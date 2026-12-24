import { useState } from "react";
import {
  flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel,
  getSortedRowModel, useReactTable,
} from "@tanstack/react-table";
import { ArrowUpDown, Trash2, AlertCircle, RefreshCw, Bird, Search } from "lucide-react";
import { IconCircleDashedPlus, IconEdit } from "@tabler/icons-react";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataTablePagination } from "@/components/DataTablePagination";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { useConfirmationDialog } from "@/hooks/useConfirmationDialog";
import { useHasPermission } from "@/hooks/use-permission";

import { useAllChickenTypes, useDeleteChickenType } from "./queries";
import AddChickenTypeSheet from "./add-chicken-type";
import UpdateChickenTypeSheet from "./edit-chicken-type";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const formatDate = (val) => {
  const m = String(val ?? "").match(/(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[3]} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : "—";
};

const SortableHeader = ({ column, label }) => (
  <Button variant="ghost"
    className="text-xs font-semibold text-gray-500 uppercase tracking-wide p-0 h-auto hover:bg-transparent"
    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
    {label} <ArrowUpDown className="ml-1 h-3 w-3" />
  </Button>
);

export default function ChickenTypeList() {
  const [sorting, setSorting] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const { showConfirmation, ConfirmationDialog } = useConfirmationDialog();

  const canCreate = useHasPermission("CHICKEN_TYPE_CREATE");
  const canEdit   = useHasPermission("CHICKEN_TYPE_EDIT");
  const canDelete = useHasPermission("CHICKEN_TYPE_DELETE");

  const { data: records = [], isLoading, isError, error, refetch, isFetching } = useAllChickenTypes();
  const deleteMutation = useDeleteChickenType();

  const handleDelete = async (record) => {
    const confirmed = await showConfirmation({
      title: "Delete chicken type?",
      description: `Are you sure you want to delete ${record.NAME}? This action cannot be undone.`,
      confirmText: "Delete",
      cancelText: "Cancel",
      variant: "destructive",
    });
    if (!confirmed) return;
    try {
      await deleteMutation.mutateAsync(record.ID);
      toast.success("Chicken type deleted successfully!");
    } catch (err) {
      toast.error(err?.message || "Failed to delete chicken type.");
    }
  };

  const columns = [
    {
      accessorKey: "NAME",
      header: ({ column }) => <SortableHeader column={column} label="Type Name" />,
      cell: ({ row }) => <div className="ml-3 text-sm font-medium text-gray-800">{row.getValue("NAME")}</div>,
    },
    {
      accessorKey: "CREATION_DATE",
      header: ({ column }) => <SortableHeader column={column} label="Created At" />,
      cell: ({ row }) => <div className="ml-3 text-sm text-gray-500">{formatDate(row.getValue("CREATION_DATE"))}</div>,
    },
    ...(canEdit || canDelete
      ? [{
          id: "actions",
          header: () => <div className="text-center">Actions</div>,
          cell: ({ row }) => (
            <div className="flex items-center justify-center gap-1">
              {canEdit && (
                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-emerald-50 hover:text-emerald-700"
                  onClick={() => setSelected(row.original)}>
                  <IconEdit className="h-4 w-4" /><span className="sr-only">Edit</span>
                </Button>
              )}
              {canDelete && (
                <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-destructive hover:bg-red-50"
                  onClick={() => handleDelete(row.original)} disabled={deleteMutation.isPending}>
                  <Trash2 className="h-4 w-4" /><span className="sr-only">Delete</span>
                </Button>
              )}
            </div>
          ),
        }]
      : []),
  ];

  const table = useReactTable({
    data: records,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <Spinner className="h-10 w-10 mb-4 text-amber-600" />
        <p className="text-sm text-gray-500">Loading chicken types...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 md:p-6">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error Loading Chicken Types</AlertTitle>
          <AlertDescription className="mt-2 flex flex-col gap-2">
            <p>{error?.message || "Failed to load chicken types."}</p>
            <Button variant="outline" size="sm" className="w-fit" onClick={() => refetch()} disabled={isFetching}>
              <RefreshCw className="mr-2 h-4 w-4" />Retry
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <div className="rounded-lg bg-white border border-gray-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-md bg-amber-50 text-amber-600">
              <Bird size={16} />
            </div>
            <div>
              <h1 className="text-sm font-bold text-gray-900">Chicken Type</h1>
              <p className="text-xs text-gray-400">{records.length} Type</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="bg-white border-gray-200" onClick={() => refetch()} disabled={isFetching}>
              <RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
              <span className="sr-only">Refresh</span>
            </Button>
            {canCreate && (
              <Button onClick={() => setIsAddOpen(true)}>
                <IconCircleDashedPlus className="mr-1" />Add Type
              </Button>
            )}
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input placeholder="Search types..." value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)} className="h-9 pl-9 bg-white border-gray-200" />
          </div>

          <div className="overflow-hidden rounded-md border border-gray-200">
            <Table>
              <TableHeader className="bg-gray-50">
                {table.getHeaderGroups().map((hg) => (
                  <TableRow key={hg.id}>
                    {hg.headers.map((h) => (
                      <TableHead key={h.id} className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow key={row.id} className="hover:bg-gray-50/70">
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="h-24 text-center">
                      <Empty>
                        <EmptyHeader>
                          <EmptyMedia variant="icon"><Bird /></EmptyMedia>
                          <EmptyTitle>No Chicken Types Found</EmptyTitle>
                        </EmptyHeader>
                      </Empty>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          <DataTablePagination table={table} />
        </div>
      </div>

      {isAddOpen && (
        <AddChickenTypeSheet open onOpenChange={setIsAddOpen} showConfirmation={showConfirmation} />
      )}
      {selected && (
        <UpdateChickenTypeSheet open record={selected} showConfirmation={showConfirmation}
          onOpenChange={(v) => { if (!v) setSelected(null); }} />
      )}
      <ConfirmationDialog />
    </div>
  );
}