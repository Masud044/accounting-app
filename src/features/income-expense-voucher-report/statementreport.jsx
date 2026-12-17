import { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import * as XLSX from "xlsx";
import { toast } from "react-toastify";
import { IconFileSpreadsheet, IconLoader2, IconX } from "@tabler/icons-react";
import { Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const formatAmount = (v) =>
  Number(v ?? 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const formatDate = (v) =>
  v
    ? new Date(v).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      })
    : "";

const columns = [
  {
    accessorKey: "VOUCHERNO",
    header: "Voucher No",
    cell: ({ getValue }) => <span className="ml-3 text-sm font-medium text-gray-800">{getValue()}</span>,
  },
  {
    accessorKey: "GL_ENTRY_DATE",
    header: "Date",
    cell: ({ getValue }) => <span className="ml-3 text-sm text-gray-600">{formatDate(getValue())}</span>,
  },
  {
    accessorKey: "DESCRIPTION_WITH_CODE",
    header: "Description",
    cell: ({ getValue }) => <span className="ml-3 text-sm text-gray-600">{getValue()}</span>,
  },
  {
    accessorKey: "AMOUNT",
    header: () => <div className="text-right pr-3">Amount</div>,
    cell: ({ getValue }) => (
      <div className="text-right pr-3 font-mono text-sm font-semibold text-gray-800">
        {formatAmount(getValue())}
      </div>
    ),
  },
];

const EMPTY_FILTER = { fromDate: "", toDate: "" };

// label: "Expense" | "Income", useReport: query hook, icon: header icon
const StatementReport = ({ label, useReport, icon: Icon }) => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  // শুরুতে খালি → filter ছাড়া সব data লোড হবে
  const [applied, setApplied] = useState(EMPTY_FILTER);

  const { data, isLoading, isFetching, isError, error } = useReport(applied, true);

  const rows = useMemo(() => data ?? [], [data]);

  const total = useMemo(
    () => rows.reduce((sum, r) => sum + Number(r.AMOUNT ?? 0), 0),
    [rows]
  );

  const table = useReactTable({
    data: rows,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const handleApply = () => setApplied({ fromDate, toDate });

  const handleClear = () => {
    setFromDate("");
    setToDate("");
    setApplied(EMPTY_FILTER);
  };

  const isFiltered = Boolean(applied.fromDate || applied.toDate);
  const title = `${label} Statement`;

  const handleExportExcel = () => {
    if (!rows.length) {
      toast.warning("Export করার মতো কোনো data নেই");
      return;
    }

    const exportData = rows.map((r) => ({
      "Voucher No": r.VOUCHERNO,
      "Date": formatDate(r.GL_ENTRY_DATE),
      "Description": r.DESCRIPTION_WITH_CODE,
      "Amount": Number(r.AMOUNT ?? 0),
    }));

    exportData.push({ "Voucher No": "", "Date": "", "Description": "Total", "Amount": total });

    const ws = XLSX.utils.json_to_sheet(exportData);
    ws["!cols"] = [{ wch: 16 }, { wch: 14 }, { wch: 40 }, { wch: 16 }];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, title);

    const suffix = isFiltered
      ? `_${applied.fromDate || "all"}_to_${applied.toDate || "all"}`
      : "_all";
    XLSX.writeFile(wb, `${label.toLowerCase()}-statement${suffix}.xlsx`);
  };

  return (
    <div className="p-4 md:p-6">
      <div className="rounded-lg bg-white border border-gray-200 shadow-sm">
        {/* Header */}
        <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100">
          <div className="flex items-center justify-center w-8 h-8 rounded-md bg-emerald-50 text-emerald-600">
            <Icon size={16} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-gray-900">{title}</h2>
            <p className="text-xs text-gray-400">
              {rows.length} entries — {isFiltered ? "filtered period" : "all time"}
            </p>
          </div>
        </div>

        <div className="p-5 space-y-4">
          {/* Summary card */}
          <div className="flex items-center justify-between rounded-md px-4 py-3 bg-emerald-50">
            <div className="flex items-center gap-2">
              <Wallet size={16} className="text-emerald-700" />
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Total {label}
              </span>
            </div>
            <span className="text-lg font-bold font-mono text-emerald-700">
              {formatAmount(total)}
            </span>
          </div>

          {/* Filters Row */}
          <div className="flex flex-wrap items-end gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="fromDate" className="text-xs font-medium text-gray-500">
                From Date
              </Label>
              <Input
                id="fromDate"
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="h-9 w-40 bg-white border-gray-200"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="toDate" className="text-xs font-medium text-gray-500">
                To Date
              </Label>
              <Input
                id="toDate"
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="h-9 w-40 bg-white border-gray-200"
              />
            </div>
            <Button
              onClick={handleApply}
              disabled={isFetching}
              className="h-9 bg-emerald-700 hover:bg-emerald-800"
            >
              {isFetching ? <IconLoader2 className="mr-1 size-4 animate-spin" /> : null}
              Apply
            </Button>
            {isFiltered ? (
              <Button variant="ghost" onClick={handleClear} disabled={isFetching} className="h-9">
                <IconX className="mr-1 size-4" />
                Clear
              </Button>
            ) : null}
            <Button
              variant="outline"
              onClick={handleExportExcel}
              disabled={isLoading || !rows.length}
              className="h-9 ml-auto bg-white border-gray-200"
            >
              <IconFileSpreadsheet className="mr-1 size-4" />
              Export Excel
            </Button>
          </div>

          {isError ? (
            <p className="text-sm text-red-500">
              {error?.message || "Report load করতে সমস্যা হয়েছে"}
            </p>
          ) : null}

          {/* Table */}
          <div className="overflow-hidden rounded-md border border-gray-200">
            <Table>
              <TableHeader className="bg-gray-50">
                {table.getHeaderGroups().map((hg) => (
                  <TableRow key={hg.id}>
                    {hg.headers.map((header) => (
                      <TableHead
                        key={header.id}
                        className="text-gray-500 text-xs font-semibold uppercase tracking-wide"
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="h-24 text-center">
                      <IconLoader2 className="mx-auto size-5 animate-spin text-gray-400" />
                    </TableCell>
                  </TableRow>
                ) : table.getRowModel().rows.length ? (
                  <>
                    {table.getRowModel().rows.map((row) => (
                      <TableRow key={row.id} className="hover:bg-gray-50/70 transition-colors">
                        {row.getVisibleCells().map((cell) => (
                          <TableCell key={cell.id}>
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                    <TableRow className="bg-gray-50 font-semibold">
                      <TableCell colSpan={3} className="ml-3 text-sm text-gray-800">
                        Total
                      </TableCell>
                      <TableCell className="text-right pr-3 font-mono text-sm text-gray-900">
                        {formatAmount(total)}
                      </TableCell>
                    </TableRow>
                  </>
                ) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="h-24 text-center text-sm text-gray-400">
                      No data found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatementReport;