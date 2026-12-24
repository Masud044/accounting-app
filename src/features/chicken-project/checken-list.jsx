

// // // import { useState, useMemo } from "react";
// // // import {
// // //   flexRender,
// // //   getCoreRowModel,
// // //   getFilteredRowModel,
// // //   getPaginationRowModel,
// // //   getSortedRowModel,
// // //   useReactTable,
// // // } from "@tanstack/react-table";
// // // import {
// // //   ArrowUpDown,
// // //   ChevronDown,
// // //   Trash2,
// // //   AlertCircle,
// // //   RefreshCw,
// // //   Bird,
// // //   Eye,
// // //   Search,
// // //   X,
// // // } from "lucide-react";
// // // import { toast } from "react-toastify";
// // // import { useNavigate } from "react-router-dom";
// // // import { IconCircleDashedPlus, IconEdit } from "@tabler/icons-react";

// // // import { Button } from "@/components/ui/button";
// // // import {
// // //   DropdownMenu,
// // //   DropdownMenuCheckboxItem,
// // //   DropdownMenuContent,
// // //   DropdownMenuTrigger,
// // // } from "@/components/ui/dropdown-menu";
// // // import { Input } from "@/components/ui/input";
// // // import { Label } from "@/components/ui/label";
// // // import {
// // //   Select,
// // //   SelectContent,
// // //   SelectItem,
// // //   SelectTrigger,
// // //   SelectValue,
// // // } from "@/components/ui/select";
// // // import {
// // //   Table,
// // //   TableBody,
// // //   TableCell,
// // //   TableHead,
// // //   TableHeader,
// // //   TableRow,
// // // } from "@/components/ui/table";
// // // import {
// // //   Tooltip,
// // //   TooltipContent,
// // //   TooltipTrigger,
// // // } from "@/components/ui/tooltip";
// // // import { DataTablePagination } from "@/components/DataTablePagination";
// // // import { useConfirmationDialog } from "@/hooks/useConfirmationDialog";
// // // import { Spinner } from "@/components/ui/spinner";
// // // import { useHasPermission } from "@/hooks/use-permission";

// // // import { useChickenProjects, useDeleteChickenProject } from "./queries";
// // // import AddChickenProjectSheet from "./add-chicken-sheet";
// // // import UpdateChickenProjectSheet from "./update-chicken-sheet";

// // // export default function ChickenProjectList() {
// // //   const [sorting, setSorting] = useState([{ id: "ID", desc: true }]);
// // //   const [columnFilters, setColumnFilters] = useState([]);
// // //   const [columnVisibility, setColumnVisibility] = useState({});
// // //   const [rowSelection, setRowSelection] = useState({});
// // //   const [globalFilter, setGlobalFilter] = useState("");

// // //   // ── Filters: Chicken Number (search) + Lot (dropdown) ──
// // //   const [chickenNumberFilter, setChickenNumberFilter] = useState("");
// // //   const [lotFilter, setLotFilter] = useState("all");

// // //   const navigate = useNavigate();

// // //   const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);
// // //   const [isUpdateSheetOpen, setIsUpdateSheetOpen] = useState(false);
// // //   const [selectedRecord, setSelectedRecord] = useState(null);

// // //   const { showConfirmation, ConfirmationDialog } = useConfirmationDialog();

// // //   // ── Permissions ──
// // //   const canCreate = useHasPermission("CHICKEN_PROJECT_CREATE");
// // //   const canEdit = useHasPermission("CHICKEN_PROJECT_EDIT");
// // //   const canDelete = useHasPermission("CHICKEN_PROJECT_DELETE");

// // //   const {
// // //     data: records = [],
// // //     isLoading,
// // //     isError,
// // //     error,
// // //     refetch,
// // //     isFetching,
// // //   } = useChickenProjects();

// // //   const deleteMutation = useDeleteChickenProject();

// // //   // ── Unique lot list for the dropdown ──
// // //   const lotOptions = useMemo(() => {
// // //     const lots = records
// // //       .map((r) => r.LOT)
// // //       .filter((l) => l !== null && l !== undefined && l !== "")
// // //       .map(String);
// // //     return [...new Set(lots)].sort((a, b) =>
// // //       a.localeCompare(b, undefined, { numeric: true })
// // //     );
// // //   }, [records]);

// // //   // ── Apply Chicken Number + Lot filters ──
// // //   const filteredRecords = useMemo(() => {
// // //     const chicken = chickenNumberFilter.trim().toLowerCase();
// // //     return records.filter((r) => {
// // //       if (lotFilter !== "all" && String(r.LOT ?? "") !== lotFilter) return false;
// // //       if (chicken && !String(r.CHICKEN_NUMBER ?? "").toLowerCase().includes(chicken)) return false;
// // //       return true;
// // //     });
// // //   }, [records, chickenNumberFilter, lotFilter]);

// // //   const hasActiveFilter = chickenNumberFilter.trim() !== "" || lotFilter !== "all";

// // //   const clearFilters = () => {
// // //     setChickenNumberFilter("");
// // //     setLotFilter("all");
// // //   };

// // //   const handleEdit = (record) => {
// // //     setSelectedRecord(record);
// // //     setIsUpdateSheetOpen(true);
// // //   };

// // //   const handleDelete = async (record) => {
// // //     const confirmed = await showConfirmation({
// // //       title: "Delete record?",
// // //       description: `Are you sure you want to delete chicken project #${record.ID}? This action cannot be undone.`,
// // //       confirmText: "Delete",
// // //       cancelText: "Cancel",
// // //       variant: "destructive",
// // //     });
// // //     if (confirmed) {
// // //       try {
// // //         await deleteMutation.mutateAsync(record.ID);
// // //         toast.success("Record deleted successfully!");
// // //       } catch (err) {
// // //         toast.error(err?.message || "Failed to delete record. Please try again.");
// // //       }
// // //     }
// // //   };

// // //   const columns = [
// // //     {
// // //       accessorKey: "CHICKEN_NUMBER",
// // //       header: ({ column }) => (
// // //         <Button
// // //           variant="ghost"
// // //           className="h-8 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wider hover:text-gray-700"
// // //           onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
// // //         >
// // //           Chicken Number <ArrowUpDown className="ml-1.5 h-3 w-3" />
// // //         </Button>
// // //       ),
// // //       cell: ({ row }) => (
// // //         <div className="font-mono text-sm font-semibold text-gray-900">
// // //           {Number(row.getValue("CHICKEN_NUMBER") || 0).toLocaleString()}
// // //         </div>
// // //       ),
// // //     },
// // //     {
// // //       accessorKey: "SHADE",
// // //       header: () => (
// // //         <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Shade</div>
// // //       ),
// // //       cell: ({ row }) => (
// // //         <div className="text-sm text-gray-700">{row.getValue("SHADE") || "—"}</div>
// // //       ),
// // //     },
// // //     {
// // //       accessorKey: "LOT",
// // //       header: () => (
// // //         <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Lot</div>
// // //       ),
// // //       cell: ({ row }) => (
// // //         <div className="text-sm text-gray-600 font-mono">{row.getValue("LOT") ?? "—"}</div>
// // //       ),
// // //     },
// // //     {
// // //       accessorKey: "DESCRIPTION",
// // //       header: () => (
// // //         <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</div>
// // //       ),
// // //       cell: ({ row }) => (
// // //         <div className="text-sm text-gray-500 max-w-xs truncate">{row.getValue("DESCRIPTION") || "—"}</div>
// // //       ),
// // //     },
// // //     {
// // //       id: "actions",
// // //       header: () => (
// // //         <div className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</div>
// // //       ),
// // //       enableHiding: false,
// // //       cell: ({ row }) => {
// // //         const record = row.original;
// // //         return (
// // //           <div className="flex items-center justify-end gap-1">
// // //             <Tooltip>
// // //               <TooltipTrigger asChild>
// // //                 <Button
// // //                   variant="ghost"
// // //                   size="icon"
// // //                   className="h-8 w-8 hover:bg-emerald-50 hover:text-emerald-600"
// // //                   onClick={(e) => {
// // //                     e.stopPropagation();
// // //                     navigate(`/dashboard/chicken-project/${record.ID}`);
// // //                   }}
// // //                 >
// // //                   <Eye className="h-4 w-4" />
// // //                   <span className="sr-only">Detail</span>
// // //                 </Button>
// // //               </TooltipTrigger>
// // //               <TooltipContent>View Details</TooltipContent>
// // //             </Tooltip>

// // //             {canEdit && (
// // //               <Tooltip>
// // //                 <TooltipTrigger asChild>
// // //                   <Button
// // //                     variant="ghost"
// // //                     size="icon"
// // //                     className="h-8 w-8 hover:bg-blue-50 hover:text-blue-600"
// // //                     onClick={(e) => {
// // //                       e.stopPropagation();
// // //                       handleEdit(record);
// // //                     }}
// // //                   >
// // //                     <IconEdit className="h-4 w-4" />
// // //                     <span className="sr-only">Edit</span>
// // //                   </Button>
// // //                 </TooltipTrigger>
// // //                 <TooltipContent>Edit</TooltipContent>
// // //               </Tooltip>
// // //             )}

// // //             {canDelete && (
// // //               <Tooltip>
// // //                 <TooltipTrigger asChild>
// // //                   <Button
// // //                     variant="ghost"
// // //                     size="icon"
// // //                     className="h-8 w-8 hover:bg-red-50 hover:text-red-600 text-gray-400"
// // //                     onClick={(e) => {
// // //                       e.stopPropagation();
// // //                       handleDelete(record);
// // //                     }}
// // //                     disabled={deleteMutation.isPending}
// // //                   >
// // //                     {deleteMutation.isPending
// // //                       ? <Spinner className="h-4 w-4" />
// // //                       : <Trash2 className="h-4 w-4" />}
// // //                     <span className="sr-only">Delete</span>
// // //                   </Button>
// // //                 </TooltipTrigger>
// // //                 <TooltipContent>Delete</TooltipContent>
// // //               </Tooltip>
// // //             )}
// // //           </div>
// // //         );
// // //       },
// // //     },
// // //   ];

// // //   const table = useReactTable({
// // //     data: filteredRecords,
// // //     columns,
// // //     onSortingChange: setSorting,
// // //     onColumnFiltersChange: setColumnFilters,
// // //     getCoreRowModel: getCoreRowModel(),
// // //     getPaginationRowModel: getPaginationRowModel(),
// // //     getSortedRowModel: getSortedRowModel(),
// // //     getFilteredRowModel: getFilteredRowModel(),
// // //     onColumnVisibilityChange: setColumnVisibility,
// // //     onRowSelectionChange: setRowSelection,
// // //     onGlobalFilterChange: setGlobalFilter,
// // //     state: { sorting, columnFilters, columnVisibility, rowSelection, globalFilter },
// // //   });

// // //   if (isLoading) {
// // //     return (
// // //       <div className="p-4 md:p-6">
// // //         <div className="rounded-xl bg-white border border-gray-200 shadow-sm">
// // //           <div className="px-6 py-4 border-b border-gray-100">
// // //             <div className="flex items-center gap-3">
// // //               <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-600">
// // //                 <Bird size={20} className="text-white" />
// // //               </div>
// // //               <div>
// // //                 <h2 className="text-base font-bold text-gray-900">Chicken Project</h2>
// // //                 <p className="text-xs text-gray-400">Loading records...</p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //           <div className="p-6 flex flex-col items-center justify-center py-16">
// // //             <Spinner className="h-10 w-10 text-emerald-600 mb-4" />
// // //             <p className="text-sm text-gray-400">Loading chicken project records...</p>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   if (isError) {
// // //     return (
// // //       <div className="p-4 md:p-6">
// // //         <div className="rounded-xl bg-white border border-gray-200 shadow-sm">
// // //           <div className="px-6 py-4 border-b border-gray-100">
// // //             <div className="flex items-center justify-between">
// // //               <div className="flex items-center gap-3">
// // //                 <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-600">
// // //                   <Bird size={20} className="text-white" />
// // //                 </div>
// // //                 <div>
// // //                   <h2 className="text-base font-bold text-gray-900">Chicken Project</h2>
// // //                   <p className="text-xs text-gray-400">Error loading records</p>
// // //                 </div>
// // //               </div>
// // //               {canCreate && (
// // //                 <Button onClick={() => setIsAddSheetOpen(true)} className="bg-emerald-600 hover:bg-emerald-700">
// // //                   <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add Record
// // //                 </Button>
// // //               )}
// // //             </div>
// // //           </div>
// // //           <div className="p-6">
// // //             <div className="rounded-lg bg-red-50 border border-red-200 p-6">
// // //               <div className="flex items-start gap-3">
// // //                 <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
// // //                 <div>
// // //                   <h4 className="text-sm font-medium text-red-800">Error Loading Records</h4>
// // //                   <p className="text-sm text-red-600 mt-1">{error?.message || "Failed to load chicken project records."}</p>
// // //                   <Button
// // //                     variant="outline"
// // //                     size="sm"
// // //                     onClick={() => refetch()}
// // //                     disabled={isFetching}
// // //                     className="mt-3 border-red-200 text-red-600 hover:bg-red-50"
// // //                   >
// // //                     {isFetching ? (
// // //                       <>
// // //                         <RefreshCw className="mr-2 h-3.5 w-3.5 animate-spin" />
// // //                         Retrying...
// // //                       </>
// // //                     ) : (
// // //                       <>
// // //                         <RefreshCw className="mr-2 h-3.5 w-3.5" />
// // //                         Retry
// // //                       </>
// // //                     )}
// // //                   </Button>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="p-4 md:p-6">
// // //       <div className="rounded-xl bg-white border border-gray-200 shadow-sm">
// // //         {/* Header */}
// // //         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 border-b border-gray-100">
// // //           <div className="flex items-center gap-3">
// // //             <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-700 shadow-sm">
// // //               <Bird size={20} className="text-white" />
// // //             </div>
// // //             <div>
// // //               <h2 className="text-base font-bold text-gray-900">Chicken Project</h2>
// // //               <p className="text-xs text-gray-400">
// // //                 {filteredRecords.length} of {records.length} {records.length === 1 ? "record" : "records"}
// // //               </p>
// // //             </div>
// // //           </div>
// // //           <div className="flex items-center gap-2">
// // //             <Button
// // //               variant="outline"
// // //               size="sm"
// // //               onClick={() => refetch()}
// // //               disabled={isFetching}
// // //               className="border-gray-200 bg-white"
// // //             >
// // //               <RefreshCw className={`h-3.5 w-3.5 mr-1.5 ${isFetching ? "animate-spin" : ""}`} />
// // //               Refresh
// // //             </Button>
// // //             {canCreate && (
// // //               <Button onClick={() => setIsAddSheetOpen(true)}>
// // //                 <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add Record
// // //               </Button>
// // //             )}
// // //           </div>
// // //         </div>

// // //         <div className="p-6 space-y-4">
// // //           {/* Filters */}
// // //           <div className="flex flex-col lg:flex-row lg:items-center gap-3 flex-wrap">
// // //             {/* Global search */}
// // //             <div className="relative w-full sm:w-64">
// // //               <Input
// // //                 placeholder="Search records..."
// // //                 value={globalFilter ?? ""}
// // //                 onChange={(e) => setGlobalFilter(e.target.value)}
// // //                 className="h-9 bg-white border-gray-200 pl-9 text-sm"
// // //               />
// // //               <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
// // //             </div>

// // //             {/* Chicken Number (search) */}
// // //             <div className="flex items-center gap-2 w-full sm:w-auto">
// // //               <Label className="text-xs font-medium text-gray-500 whitespace-nowrap">Chicken Number</Label>
// // //               <div className="relative w-full sm:w-44">
// // //                 <Input
// // //                   placeholder="Filter chicken number..."
// // //                   value={chickenNumberFilter}
// // //                   onChange={(e) => setChickenNumberFilter(e.target.value)}
// // //                   className="h-9 bg-white border-gray-200 pr-8 text-sm focus-visible:ring-1 focus-visible:ring-emerald-300"
// // //                 />
// // //                 {chickenNumberFilter && (
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => setChickenNumberFilter("")}
// // //                     className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
// // //                     title="Clear chicken number"
// // //                   >
// // //                     <X className="h-4 w-4" />
// // //                   </button>
// // //                 )}
// // //               </div>
// // //             </div>

// // //             {/* Lot (dropdown) */}
// // //             <div className="flex items-center gap-2 w-full sm:w-auto">
// // //               <Label className="text-xs font-medium text-gray-500 whitespace-nowrap">Lot</Label>
// // //               <div className="w-full sm:w-40">
// // //                 <Select value={lotFilter} onValueChange={setLotFilter}>
// // //                   <SelectTrigger className="h-9 bg-white border-gray-200 text-sm focus:ring-1 focus:ring-emerald-300">
// // //                     <SelectValue placeholder="All lots" />
// // //                   </SelectTrigger>
// // //                   <SelectContent>
// // //                     <SelectItem value="all">All Lots</SelectItem>
// // //                     {lotOptions.map((lot) => (
// // //                       <SelectItem key={lot} value={lot}>
// // //                         {lot}
// // //                       </SelectItem>
// // //                     ))}
// // //                   </SelectContent>
// // //                 </Select>
// // //               </div>
// // //             </div>

// // //             {hasActiveFilter && (
// // //               <Button
// // //                 variant="ghost"
// // //                 className="h-9 text-gray-500 hover:text-gray-800"
// // //                 onClick={clearFilters}
// // //               >
// // //                 <X className="h-4 w-4 mr-1" /> Clear filters
// // //               </Button>
// // //             )}

// // //             <div className="lg:ml-auto">
// // //               <DropdownMenu>
// // //                 <DropdownMenuTrigger asChild>
// // //                   <Button variant="outline" className="h-9 border-gray-200 bg-white text-sm">
// // //                     Columns <ChevronDown className="ml-1.5 h-3.5 w-3.5" />
// // //                   </Button>
// // //                 </DropdownMenuTrigger>
// // //                 <DropdownMenuContent align="end" className="bg-white border-gray-200">
// // //                   {table.getAllColumns().filter((col) => col.getCanHide()).map((col) => (
// // //                     <DropdownMenuCheckboxItem
// // //                       key={col.id}
// // //                       className="capitalize text-sm"
// // //                       checked={col.getIsVisible()}
// // //                       onCheckedChange={(v) => col.toggleVisibility(!!v)}
// // //                     >
// // //                       {col.id.replace(/_/g, " ").toLowerCase()}
// // //                     </DropdownMenuCheckboxItem>
// // //                   ))}
// // //                 </DropdownMenuContent>
// // //               </DropdownMenu>
// // //             </div>
// // //           </div>

// // //           {/* Table */}
// // //           <div className="overflow-hidden rounded-xl border border-gray-200">
// // //             <Table>
// // //               <TableHeader className="bg-gray-50">
// // //                 {table.getHeaderGroups().map((hg) => (
// // //                   <TableRow key={hg.id}>
// // //                     {hg.headers.map((h) => (
// // //                       <TableHead key={h.id} className="py-2.5">
// // //                         {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
// // //                       </TableHead>
// // //                     ))}
// // //                   </TableRow>
// // //                 ))}
// // //               </TableHeader>
// // //               <TableBody>
// // //                 {table.getRowModel().rows?.length ? (
// // //                   table.getRowModel().rows.map((row) => (
// // //                     <TableRow
// // //                       key={row.id}
// // //                       data-state={row.getIsSelected() && "selected"}
// // //                       className="hover:bg-gray-50/70 transition-colors"
// // //                     >
// // //                       {row.getVisibleCells().map((cell) => (
// // //                         <TableCell key={cell.id} className="py-2.5">
// // //                           {flexRender(cell.column.columnDef.cell, cell.getContext())}
// // //                         </TableCell>
// // //                       ))}
// // //                     </TableRow>
// // //                   ))
// // //                 ) : (
// // //                   <TableRow>
// // //                     <TableCell colSpan={columns.length} className="h-24 text-center">
// // //                       <div className="flex flex-col items-center gap-2">
// // //                         <Bird className="h-10 w-10 text-gray-300" />
// // //                         <p className="text-sm font-medium text-gray-500">
// // //                           {hasActiveFilter ? "No records match the selected filters" : "No Records Found"}
// // //                         </p>
// // //                         {!hasActiveFilter && (
// // //                           <p className="text-xs text-gray-400">Click "Add Record" to create a new entry</p>
// // //                         )}
// // //                       </div>
// // //                     </TableCell>
// // //                   </TableRow>
// // //                 )}
// // //               </TableBody>
// // //             </Table>
// // //           </div>

// // //           {/* Pagination */}
// // //           <div className="border-t border-gray-100 pt-3">
// // //             <DataTablePagination table={table} />
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* Sheets */}
// // //       {isAddSheetOpen && (
// // //         <AddChickenProjectSheet
// // //           open={isAddSheetOpen}
// // //           onOpenChange={setIsAddSheetOpen}
// // //           showConfirmation={showConfirmation}
// // //         />
// // //       )}
// // //       {isUpdateSheetOpen && (
// // //         <UpdateChickenProjectSheet
// // //           open={isUpdateSheetOpen}
// // //           onOpenChange={setIsUpdateSheetOpen}
// // //           showConfirmation={showConfirmation}
// // //           record={selectedRecord}
// // //         />
// // //       )}
// // //       <ConfirmationDialog />
// // //     </div>
// // //   );
// // // }
// // import { useState, useMemo } from "react";
// // import {
// //   flexRender,
// //   getCoreRowModel,
// //   getFilteredRowModel,
// //   getPaginationRowModel,
// //   getSortedRowModel,
// //   useReactTable,
// // } from "@tanstack/react-table";
// // import {
// //   ArrowUpDown,
// //   ChevronDown,
// //   Trash2,
// //   AlertCircle,
// //   RefreshCw,
// //   Bird,
// //   Eye,
// //   Search,
// //   X,
// // } from "lucide-react";
// // import { toast } from "react-toastify";
// // import { useNavigate } from "react-router-dom";
// // import { IconCircleDashedPlus, IconEdit } from "@tabler/icons-react";

// // import { Button } from "@/components/ui/button";
// // import {
// //   DropdownMenu,
// //   DropdownMenuCheckboxItem,
// //   DropdownMenuContent,
// //   DropdownMenuTrigger,
// // } from "@/components/ui/dropdown-menu";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import {
// //   Select,
// //   SelectContent,
// //   SelectItem,
// //   SelectTrigger,
// //   SelectValue,
// // } from "@/components/ui/select";
// // import {
// //   Table,
// //   TableBody,
// //   TableCell,
// //   TableHead,
// //   TableHeader,
// //   TableRow,
// // } from "@/components/ui/table";
// // import {
// //   Tooltip,
// //   TooltipContent,
// //   TooltipTrigger,
// // } from "@/components/ui/tooltip";
// // import { DataTablePagination } from "@/components/DataTablePagination";
// // import { useConfirmationDialog } from "@/hooks/useConfirmationDialog";
// // import { Spinner } from "@/components/ui/spinner";
// // import { useHasPermission } from "@/hooks/use-permission";

// // import { useChickenProjects, useDeleteChickenProject } from "./queries";
// // import AddChickenProjectSheet from "./add-chicken-sheet";
// // import UpdateChickenProjectSheet from "./update-chicken-sheet";

// // const formatDate = (val) => {
// //   if (!val) return "—";
// //   const isoMatch = String(val).match(/(\d{4})-(\d{2})-(\d{2})/);
// //   if (!isoMatch) return "—";
// //   const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
// //   const [, year, month, day] = isoMatch;
// //   return `${day} ${months[Number(month) - 1]} ${year}`;
// // };

// // export default function ChickenProjectList() {
// //   const [sorting, setSorting] = useState([{ id: "ID", desc: true }]);
// //   const [columnFilters, setColumnFilters] = useState([]);
// //   const [columnVisibility, setColumnVisibility] = useState({});
// //   const [rowSelection, setRowSelection] = useState({});
// //   const [globalFilter, setGlobalFilter] = useState("");

// //   // ── Filters: Chicken Number (search) + Lot (dropdown) ──
// //   const [chickenNumberFilter, setChickenNumberFilter] = useState("");
// //   const [lotFilter, setLotFilter] = useState("all");

// //   const navigate = useNavigate();

// //   const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);
// //   const [isUpdateSheetOpen, setIsUpdateSheetOpen] = useState(false);
// //   const [selectedRecord, setSelectedRecord] = useState(null);

// //   const { showConfirmation, ConfirmationDialog } = useConfirmationDialog();

// //   // ── Permissions ──
// //   const canCreate = useHasPermission("CHICKEN_PROJECT_CREATE");
// //   const canEdit = useHasPermission("CHICKEN_PROJECT_EDIT");
// //   const canDelete = useHasPermission("CHICKEN_PROJECT_DELETE");

// //   const {
// //     data: records = [],
// //     isLoading,
// //     isError,
// //     error,
// //     refetch,
// //     isFetching,
// //   } = useChickenProjects();

// //   const deleteMutation = useDeleteChickenProject();

// //   // ── Unique lot list for the dropdown ──
// //   const lotOptions = useMemo(() => {
// //     const lots = records
// //       .map((r) => r.LOT)
// //       .filter((l) => l !== null && l !== undefined && l !== "")
// //       .map(String);
// //     return [...new Set(lots)].sort((a, b) =>
// //       a.localeCompare(b, undefined, { numeric: true })
// //     );
// //   }, [records]);

// //   // ── Apply Chicken Number + Lot filters ──
// //   const filteredRecords = useMemo(() => {
// //     const chicken = chickenNumberFilter.trim().toLowerCase();
// //     return records.filter((r) => {
// //       if (lotFilter !== "all" && String(r.LOT ?? "") !== lotFilter) return false;
// //       if (chicken && !String(r.CHICKEN_NUMBER ?? "").toLowerCase().includes(chicken)) return false;
// //       return true;
// //     });
// //   }, [records, chickenNumberFilter, lotFilter]);

// //   const hasActiveFilter = chickenNumberFilter.trim() !== "" || lotFilter !== "all";

// //   const clearFilters = () => {
// //     setChickenNumberFilter("");
// //     setLotFilter("all");
// //   };

// //   const handleEdit = (record) => {
// //     setSelectedRecord(record);
// //     setIsUpdateSheetOpen(true);
// //   };

// //   const handleDelete = async (record) => {
// //     const confirmed = await showConfirmation({
// //       title: "Delete record?",
// //       description: `Are you sure you want to delete chicken project #${record.ID}? This action cannot be undone.`,
// //       confirmText: "Delete",
// //       cancelText: "Cancel",
// //       variant: "destructive",
// //     });
// //     if (confirmed) {
// //       try {
// //         await deleteMutation.mutateAsync(record.ID);
// //         toast.success("Record deleted successfully!");
// //       } catch (err) {
// //         toast.error(err?.message || "Failed to delete record. Please try again.");
// //       }
// //     }
// //   };

// //   const columns = [
// //     {
// //       accessorKey: "CHICKEN_NUMBER",
// //       header: ({ column }) => (
// //         <Button
// //           variant="ghost"
// //           className="h-8 px-2 text-xs font-semibold text-gray-500 uppercase tracking-wider hover:text-gray-700"
// //           onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
// //         >
// //           Chicken Number <ArrowUpDown className="ml-1.5 h-3 w-3" />
// //         </Button>
// //       ),
// //       cell: ({ row }) => (
// //         <div className="font-mono text-sm font-semibold text-gray-900">
// //           {Number(row.getValue("CHICKEN_NUMBER") || 0).toLocaleString()}
// //         </div>
// //       ),
// //     },
// //     {
// //       accessorKey: "SHADE",
// //       header: () => (
// //         <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Shade</div>
// //       ),
// //       cell: ({ row }) => (
// //         <div className="text-sm text-gray-700">{row.getValue("SHADE") || "—"}</div>
// //       ),
// //     },
// //     {
// //       accessorKey: "LOT",
// //       header: () => (
// //         <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Lot</div>
// //       ),
// //       cell: ({ row }) => (
// //         <div className="text-sm text-gray-600 font-mono">{row.getValue("LOT") ?? "—"}</div>
// //       ),
// //     },
// //     {
// //       accessorKey: "LOT_START_DATE",
// //       header: () => (
// //         <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Lot Start Date</div>
// //       ),
// //       cell: ({ row }) => (
// //         <div className="text-sm text-gray-700">{formatDate(row.getValue("LOT_START_DATE"))}</div>
// //       ),
// //     },
// //     {
// //       accessorKey: "LOT_END_DATE",
// //       header: () => (
// //         <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Lot End Date</div>
// //       ),
// //       cell: ({ row }) => (
// //         <div className="text-sm text-gray-700">{formatDate(row.getValue("LOT_END_DATE"))}</div>
// //       ),
// //     },
// //     {
// //       accessorKey: "DESCRIPTION",
// //       header: () => (
// //         <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</div>
// //       ),
// //       cell: ({ row }) => (
// //         <div className="text-sm text-gray-500 max-w-xs truncate">{row.getValue("DESCRIPTION") || "—"}</div>
// //       ),
// //     },
// //     {
// //       id: "actions",
// //       header: () => (
// //         <div className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</div>
// //       ),
// //       enableHiding: false,
// //       cell: ({ row }) => {
// //         const record = row.original;
// //         return (
// //           <div className="flex items-center justify-end gap-1">
// //             <Tooltip>
// //               <TooltipTrigger asChild>
// //                 <Button
// //                   variant="ghost"
// //                   size="icon"
// //                   className="h-8 w-8 hover:bg-emerald-50 hover:text-emerald-600"
// //                   onClick={(e) => {
// //                     e.stopPropagation();
// //                     navigate(`/dashboard/chicken-project/${record.ID}`);
// //                   }}
// //                 >
// //                   <Eye className="h-4 w-4" />
// //                   <span className="sr-only">Detail</span>
// //                 </Button>
// //               </TooltipTrigger>
// //               <TooltipContent>View Details</TooltipContent>
// //             </Tooltip>

// //             {canEdit && (
// //               <Tooltip>
// //                 <TooltipTrigger asChild>
// //                   <Button
// //                     variant="ghost"
// //                     size="icon"
// //                     className="h-8 w-8 hover:bg-blue-50 hover:text-blue-600"
// //                     onClick={(e) => {
// //                       e.stopPropagation();
// //                       handleEdit(record);
// //                     }}
// //                   >
// //                     <IconEdit className="h-4 w-4" />
// //                     <span className="sr-only">Edit</span>
// //                   </Button>
// //                 </TooltipTrigger>
// //                 <TooltipContent>Edit</TooltipContent>
// //               </Tooltip>
// //             )}

// //             {canDelete && (
// //               <Tooltip>
// //                 <TooltipTrigger asChild>
// //                   <Button
// //                     variant="ghost"
// //                     size="icon"
// //                     className="h-8 w-8 hover:bg-red-50 hover:text-red-600 text-gray-400"
// //                     onClick={(e) => {
// //                       e.stopPropagation();
// //                       handleDelete(record);
// //                     }}
// //                     disabled={deleteMutation.isPending}
// //                   >
// //                     {deleteMutation.isPending
// //                       ? <Spinner className="h-4 w-4" />
// //                       : <Trash2 className="h-4 w-4" />}
// //                     <span className="sr-only">Delete</span>
// //                   </Button>
// //                 </TooltipTrigger>
// //                 <TooltipContent>Delete</TooltipContent>
// //               </Tooltip>
// //             )}
// //           </div>
// //         );
// //       },
// //     },
// //   ];

// //   const table = useReactTable({
// //     data: filteredRecords,
// //     columns,
// //     onSortingChange: setSorting,
// //     onColumnFiltersChange: setColumnFilters,
// //     getCoreRowModel: getCoreRowModel(),
// //     getPaginationRowModel: getPaginationRowModel(),
// //     getSortedRowModel: getSortedRowModel(),
// //     getFilteredRowModel: getFilteredRowModel(),
// //     onColumnVisibilityChange: setColumnVisibility,
// //     onRowSelectionChange: setRowSelection,
// //     onGlobalFilterChange: setGlobalFilter,
// //     state: { sorting, columnFilters, columnVisibility, rowSelection, globalFilter },
// //   });

// //   if (isLoading) {
// //     return (
// //       <div className="p-4 md:p-6">
// //         <div className="rounded-xl bg-white border border-gray-200 shadow-sm">
// //           <div className="px-6 py-4 border-b border-gray-100">
// //             <div className="flex items-center gap-3">
// //               <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-600">
// //                 <Bird size={20} className="text-white" />
// //               </div>
// //               <div>
// //                 <h2 className="text-base font-bold text-gray-900">Chicken Project</h2>
// //                 <p className="text-xs text-gray-400">Loading records...</p>
// //               </div>
// //             </div>
// //           </div>
// //           <div className="p-6 flex flex-col items-center justify-center py-16">
// //             <Spinner className="h-10 w-10 text-emerald-600 mb-4" />
// //             <p className="text-sm text-gray-400">Loading chicken project records...</p>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (isError) {
// //     return (
// //       <div className="p-4 md:p-6">
// //         <div className="rounded-xl bg-white border border-gray-200 shadow-sm">
// //           <div className="px-6 py-4 border-b border-gray-100">
// //             <div className="flex items-center justify-between">
// //               <div className="flex items-center gap-3">
// //                 <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-600">
// //                   <Bird size={20} className="text-white" />
// //                 </div>
// //                 <div>
// //                   <h2 className="text-base font-bold text-gray-900">Chicken Project</h2>
// //                   <p className="text-xs text-gray-400">Error loading records</p>
// //                 </div>
// //               </div>
// //               {canCreate && (
// //                 <Button onClick={() => setIsAddSheetOpen(true)} className="bg-emerald-600 hover:bg-emerald-700">
// //                   <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add Record
// //                 </Button>
// //               )}
// //             </div>
// //           </div>
// //           <div className="p-6">
// //             <div className="rounded-lg bg-red-50 border border-red-200 p-6">
// //               <div className="flex items-start gap-3">
// //                 <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
// //                 <div>
// //                   <h4 className="text-sm font-medium text-red-800">Error Loading Records</h4>
// //                   <p className="text-sm text-red-600 mt-1">{error?.message || "Failed to load chicken project records."}</p>
// //                   <Button
// //                     variant="outline"
// //                     size="sm"
// //                     onClick={() => refetch()}
// //                     disabled={isFetching}
// //                     className="mt-3 border-red-200 text-red-600 hover:bg-red-50"
// //                   >
// //                     {isFetching ? (
// //                       <>
// //                         <RefreshCw className="mr-2 h-3.5 w-3.5 animate-spin" />
// //                         Retrying...
// //                       </>
// //                     ) : (
// //                       <>
// //                         <RefreshCw className="mr-2 h-3.5 w-3.5" />
// //                         Retry
// //                       </>
// //                     )}
// //                   </Button>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="p-4 md:p-6">
// //       <div className="rounded-xl bg-white border border-gray-200 shadow-sm">
// //         {/* Header */}
// //         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 border-b border-gray-100">
// //           <div className="flex items-center gap-3">
// //             <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-700 shadow-sm">
// //               <Bird size={20} className="text-white" />
// //             </div>
// //             <div>
// //               <h2 className="text-base font-bold text-gray-900">Chicken Project</h2>
// //               <p className="text-xs text-gray-400">
// //                 {filteredRecords.length} of {records.length} {records.length === 1 ? "record" : "records"}
// //               </p>
// //             </div>
// //           </div>
// //           <div className="flex items-center gap-2">
// //             <Button
// //               variant="outline"
// //               size="sm"
// //               onClick={() => refetch()}
// //               disabled={isFetching}
// //               className="border-gray-200 bg-white"
// //             >
// //               <RefreshCw className={`h-3.5 w-3.5 mr-1.5 ${isFetching ? "animate-spin" : ""}`} />
// //               Refresh
// //             </Button>
// //             {canCreate && (
// //               <Button onClick={() => setIsAddSheetOpen(true)}>
// //                 <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add Record
// //               </Button>
// //             )}
// //           </div>
// //         </div>

// //         <div className="p-6 space-y-4">
// //           {/* Filters */}
// //           <div className="flex flex-col lg:flex-row lg:items-center gap-3 flex-wrap">
// //             {/* Global search */}
// //             <div className="relative w-full sm:w-64">
// //               <Input
// //                 placeholder="Search records..."
// //                 value={globalFilter ?? ""}
// //                 onChange={(e) => setGlobalFilter(e.target.value)}
// //                 className="h-9 bg-white border-gray-200 pl-9 text-sm"
// //               />
// //               <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
// //             </div>

// //             {/* Chicken Number (search) */}
// //             <div className="flex items-center gap-2 w-full sm:w-auto">
// //               <Label className="text-xs font-medium text-gray-500 whitespace-nowrap">Chicken Number</Label>
// //               <div className="relative w-full sm:w-44">
// //                 <Input
// //                   placeholder="Filter chicken number..."
// //                   value={chickenNumberFilter}
// //                   onChange={(e) => setChickenNumberFilter(e.target.value)}
// //                   className="h-9 bg-white border-gray-200 pr-8 text-sm focus-visible:ring-1 focus-visible:ring-emerald-300"
// //                 />
// //                 {chickenNumberFilter && (
// //                   <button
// //                     type="button"
// //                     onClick={() => setChickenNumberFilter("")}
// //                     className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
// //                     title="Clear chicken number"
// //                   >
// //                     <X className="h-4 w-4" />
// //                   </button>
// //                 )}
// //               </div>
// //             </div>

// //             {/* Lot (dropdown) */}
// //             <div className="flex items-center gap-2 w-full sm:w-auto">
// //               <Label className="text-xs font-medium text-gray-500 whitespace-nowrap">Lot</Label>
// //               <div className="w-full sm:w-40">
// //                 <Select value={lotFilter} onValueChange={setLotFilter}>
// //                   <SelectTrigger className="h-9 bg-white border-gray-200 text-sm focus:ring-1 focus:ring-emerald-300">
// //                     <SelectValue placeholder="All lots" />
// //                   </SelectTrigger>
// //                   <SelectContent>
// //                     <SelectItem value="all">All Lots</SelectItem>
// //                     {lotOptions.map((lot) => (
// //                       <SelectItem key={lot} value={lot}>
// //                         {lot}
// //                       </SelectItem>
// //                     ))}
// //                   </SelectContent>
// //                 </Select>
// //               </div>
// //             </div>

// //             {hasActiveFilter && (
// //               <Button
// //                 variant="ghost"
// //                 className="h-9 text-gray-500 hover:text-gray-800"
// //                 onClick={clearFilters}
// //               >
// //                 <X className="h-4 w-4 mr-1" /> Clear filters
// //               </Button>
// //             )}

// //             <div className="lg:ml-auto">
// //               <DropdownMenu>
// //                 <DropdownMenuTrigger asChild>
// //                   <Button variant="outline" className="h-9 border-gray-200 bg-white text-sm">
// //                     Columns <ChevronDown className="ml-1.5 h-3.5 w-3.5" />
// //                   </Button>
// //                 </DropdownMenuTrigger>
// //                 <DropdownMenuContent align="end" className="bg-white border-gray-200">
// //                   {table.getAllColumns().filter((col) => col.getCanHide()).map((col) => (
// //                     <DropdownMenuCheckboxItem
// //                       key={col.id}
// //                       className="capitalize text-sm"
// //                       checked={col.getIsVisible()}
// //                       onCheckedChange={(v) => col.toggleVisibility(!!v)}
// //                     >
// //                       {col.id.replace(/_/g, " ").toLowerCase()}
// //                     </DropdownMenuCheckboxItem>
// //                   ))}
// //                 </DropdownMenuContent>
// //               </DropdownMenu>
// //             </div>
// //           </div>

// //           {/* Table */}
// //           <div className="overflow-hidden rounded-xl border border-gray-200">
// //             <Table>
// //               <TableHeader className="bg-gray-50">
// //                 {table.getHeaderGroups().map((hg) => (
// //                   <TableRow key={hg.id}>
// //                     {hg.headers.map((h) => (
// //                       <TableHead key={h.id} className="py-2.5">
// //                         {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
// //                       </TableHead>
// //                     ))}
// //                   </TableRow>
// //                 ))}
// //               </TableHeader>
// //               <TableBody>
// //                 {table.getRowModel().rows?.length ? (
// //                   table.getRowModel().rows.map((row) => (
// //                     <TableRow
// //                       key={row.id}
// //                       data-state={row.getIsSelected() && "selected"}
// //                       className="hover:bg-gray-50/70 transition-colors"
// //                     >
// //                       {row.getVisibleCells().map((cell) => (
// //                         <TableCell key={cell.id} className="py-2.5">
// //                           {flexRender(cell.column.columnDef.cell, cell.getContext())}
// //                         </TableCell>
// //                       ))}
// //                     </TableRow>
// //                   ))
// //                 ) : (
// //                   <TableRow>
// //                     <TableCell colSpan={columns.length} className="h-24 text-center">
// //                       <div className="flex flex-col items-center gap-2">
// //                         <Bird className="h-10 w-10 text-gray-300" />
// //                         <p className="text-sm font-medium text-gray-500">
// //                           {hasActiveFilter ? "No records match the selected filters" : "No Records Found"}
// //                         </p>
// //                         {!hasActiveFilter && (
// //                           <p className="text-xs text-gray-400">Click "Add Record" to create a new entry</p>
// //                         )}
// //                       </div>
// //                     </TableCell>
// //                   </TableRow>
// //                 )}
// //               </TableBody>
// //             </Table>
// //           </div>

// //           {/* Pagination */}
// //           <div className="border-t border-gray-100 pt-3">
// //             <DataTablePagination table={table} />
// //           </div>
// //         </div>
// //       </div>

// //       {/* Sheets */}
// //       {isAddSheetOpen && (
// //         <AddChickenProjectSheet
// //           open={isAddSheetOpen}
// //           onOpenChange={setIsAddSheetOpen}
// //           showConfirmation={showConfirmation}
// //         />
// //       )}
// //       {isUpdateSheetOpen && (
// //         <UpdateChickenProjectSheet
// //           open={isUpdateSheetOpen}
// //           onOpenChange={setIsUpdateSheetOpen}
// //           showConfirmation={showConfirmation}
// //           record={selectedRecord}
// //         />
// //       )}
// //       <ConfirmationDialog />
// //     </div>
// //   );
// // }


// import { useState, useMemo, useRef, useEffect } from "react";
// import {
//   flexRender,
//   getCoreRowModel,
//   getFilteredRowModel,
//   getPaginationRowModel,
//   getSortedRowModel,
//   useReactTable,
// } from "@tanstack/react-table";
// import { create } from "zustand";
// import {
//   ArrowUp,
//   ArrowDown,
//   ChevronDown,
//   Trash2,
//   AlertCircle,
//   RefreshCw,
//   Bird,
//   Eye,
//   Search,
//   X,
// } from "lucide-react";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import { IconCircleDashedPlus, IconEdit } from "@tabler/icons-react";

// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuCheckboxItem,
//   DropdownMenuContent,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Skeleton } from "@/components/ui/skeleton";
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";
// import { DataTablePagination } from "@/components/DataTablePagination";
// import { useConfirmationDialog } from "@/hooks/useConfirmationDialog";
// import { Spinner } from "@/components/ui/spinner";
// import { useHasPermission } from "@/hooks/use-permission";

// import { useChickenProjects, useDeleteChickenProject } from "./queries";
// import AddChickenProjectSheet from "./add-chicken-sheet";
// import UpdateChickenProjectSheet from "./update-chicken-sheet";

// /* ─────────────────────────── constants / helpers ─────────────────────────── */

// // pinned columns (2) + 3 scrolling columns × ~115px ≈ 800px (SKILL.md → Breakpoint)
// const NARROW_BELOW = 800;
// // Skip header pinning when a page has ~15 rows or fewer
// const PIN_HEADER_MIN_ROWS = 15;
// // Bounded height for the single scroll container. Adjust 22rem to your page chrome.
// const TABLE_MAX_H = "max-h-[calc(100dvh-22rem)]";

// const TH_TEXT = "text-xs font-semibold uppercase tracking-wider text-gray-500";

// const SORT_OPTIONS = [
//   { value: "ID:desc", label: "Newest first" },
//   { value: "ID:asc", label: "Oldest first" },
//   { value: "CHICKEN_NUMBER:asc", label: "Chicken number (low → high)" },
//   { value: "CHICKEN_NUMBER:desc", label: "Chicken number (high → low)" },
//   { value: "LOT_START_DATE:desc", label: "Lot start (latest)" },
//   { value: "LOT_START_DATE:asc", label: "Lot start (earliest)" },
// ];

// const formatDate = (val) => {
//   if (!val) return "—";
//   const isoMatch = String(val).match(/(\d{4})-(\d{2})-(\d{2})/);
//   if (!isoMatch) return "—";
//   const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
//   const [, year, month, day] = isoMatch;
//   return `${day} ${months[Number(month) - 1]} ${year}`;
// };

// const isMissing = (v) => v === null || v === undefined || v === "";

// const Dash = () => <span className="text-gray-400">—</span>;

// const formatChickenNumber = (v) =>
//   Number.isFinite(Number(v)) ? Number(v).toLocaleString() : String(v);

// /* Active row: one id at a time, same id again clears it (SKILL.md → Row click) */
// const useActiveRowStore = create((set) => ({
//   activeId: null,
//   toggle: (id) => set((s) => ({ activeId: s.activeId === id ? null : id })),
//   clear: () => set({ activeId: null }),
// }));

// function useContainerWidth() {
//   const ref = useRef(null);
//   const [width, setWidth] = useState(null);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
//     ro.observe(el);
//     return () => ro.disconnect();
//   }, []);
//   return [ref, width];
// }

// /* Sort arrow only on the active column */
// function SortHeader({ column, label }) {
//   const sorted = column.getIsSorted();
//   return (
//     <Button
//       variant="ghost"
//       className={cn("-ml-2 h-8 px-2 hover:text-gray-700", TH_TEXT)}
//       onClick={() => column.toggleSorting(sorted === "asc")}
//     >
//       {label}
//       {sorted === "asc" && <ArrowUp className="ml-1.5 h-3 w-3" />}
//       {sorted === "desc" && <ArrowDown className="ml-1.5 h-3 w-3" />}
//     </Button>
//   );
// }

// const PlainHeader = ({ label }) => <span className={TH_TEXT}>{label}</span>;

// /* ───────────────────────────────── page ───────────────────────────────── */

// export default function ChickenProjectList() {
//   const [sorting, setSorting] = useState([{ id: "ID", desc: true }]);
//   const [columnFilters, setColumnFilters] = useState([]);
//   // ID is a hidden sort-key column so the default "newest first" sort really works
//   const [columnVisibility, setColumnVisibility] = useState({ ID: false });
//   const [globalFilter, setGlobalFilter] = useState("");

//   // ── Filters: Chicken Number (search) + Lot (dropdown) ──
//   const [chickenNumberFilter, setChickenNumberFilter] = useState("");
//   const [lotFilter, setLotFilter] = useState("all");

//   const navigate = useNavigate();

//   const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);
//   const [isUpdateSheetOpen, setIsUpdateSheetOpen] = useState(false);
//   const [selectedRecord, setSelectedRecord] = useState(null);
//   const [expandedId, setExpandedId] = useState(null); // phone: one row open at a time

//   const activeId = useActiveRowStore((s) => s.activeId);
//   const toggleActive = useActiveRowStore((s) => s.toggle);

//   const [containerRef, containerWidth] = useContainerWidth();
//   const isNarrow = containerWidth !== null && containerWidth < NARROW_BELOW;

//   const { showConfirmation, ConfirmationDialog } = useConfirmationDialog();

//   // ── Permissions ──
//   const canCreate = useHasPermission("CHICKEN_PROJECT_CREATE");
//   const canEdit = useHasPermission("CHICKEN_PROJECT_EDIT");
//   const canDelete = useHasPermission("CHICKEN_PROJECT_DELETE");

//   const {
//     data: records = [],
//     isLoading,
//     isError,
//     error,
//     refetch,
//     isFetching,
//   } = useChickenProjects();

//   const deleteMutation = useDeleteChickenProject();

//   // ── Unique lot list for the dropdown ──
//   const lotOptions = useMemo(() => {
//     const lots = records
//       .map((r) => r.LOT)
//       .filter((l) => l !== null && l !== undefined && l !== "")
//       .map(String);
//     return [...new Set(lots)].sort((a, b) =>
//       a.localeCompare(b, undefined, { numeric: true })
//     );
//   }, [records]);

//   // ── Apply Chicken Number + Lot filters ──
//   const filteredRecords = useMemo(() => {
//     const chicken = chickenNumberFilter.trim().toLowerCase();
//     return records.filter((r) => {
//       if (lotFilter !== "all" && String(r.LOT ?? "") !== lotFilter) return false;
//       if (chicken && !String(r.CHICKEN_NUMBER ?? "").toLowerCase().includes(chicken)) return false;
//       return true;
//     });
//   }, [records, chickenNumberFilter, lotFilter]);

//   const hasActiveFilter =
//     chickenNumberFilter.trim() !== "" || lotFilter !== "all" || globalFilter !== "";

//   const clearFilters = () => {
//     setChickenNumberFilter("");
//     setLotFilter("all");
//     setGlobalFilter("");
//   };

//   const handleEdit = (record) => {
//     setSelectedRecord(record);
//     setIsUpdateSheetOpen(true);
//   };

//   const handleView = (record) => navigate(`/dashboard/chicken-project/${record.ID}`);

//   const handleDelete = async (record) => {
//     const confirmed = await showConfirmation({
//       title: "Delete record?",
//       description: `Are you sure you want to delete chicken project #${record.ID}? This action cannot be undone.`,
//       confirmText: "Delete",
//       cancelText: "Cancel",
//       variant: "destructive",
//     });
//     if (confirmed) {
//       try {
//         await deleteMutation.mutateAsync(record.ID);
//         toast.success("Record deleted successfully!");
//       } catch (err) {
//         toast.error(err?.message || "Failed to delete record. Please try again.");
//       }
//     }
//   };

//   /*
//    * Column classification (SKILL.md → Read the table first)
//    *   Identity : CHICKEN_NUMBER  → pinned left
//    *   State    : SHADE
//    *   Meta     : LOT
//    *   Date     : LOT_START_DATE, LOT_END_DATE
//    *   Meta     : DESCRIPTION     → the one flexible column
//    *   Action   : actions         → pinned right
//    * 7 columns → "wide": all columns kept, horizontal scroll, pinned.
//    */
//   const columns = [
//     { accessorKey: "ID", enableHiding: false, enableGlobalFilter: false },
//     {
//       accessorKey: "CHICKEN_NUMBER",
//       header: ({ column }) => <SortHeader column={column} label="Chicken Number" />,
//       cell: ({ getValue }) => {
//         const v = getValue();
//         return isMissing(v) ? (
//           <Dash />
//         ) : (
//           <span className="font-mono text-sm font-semibold tabular-nums text-gray-900">
//             {formatChickenNumber(v)}
//           </span>
//         );
//       },
//       meta: { pin: "left", width: "w-[180px] min-w-[180px]", align: "text-left" },
//     },
//     {
//       accessorKey: "SHADE",
//       header: () => <PlainHeader label="Shade" />,
//       cell: ({ getValue }) =>
//         isMissing(getValue()) ? <Dash /> : <span className="text-gray-700">{getValue()}</span>,
//       meta: { width: "w-[140px] min-w-[140px]", align: "text-left" },
//     },
    
//     {
//       accessorKey: "LOT",
//       header: ({ column }) => <SortHeader column={column} label="Lot" />,
//       cell: ({ getValue }) =>
//         isMissing(getValue()) ? (
//           <Dash />
//         ) : (
//           <span className="font-mono tabular-nums text-gray-600">{getValue()}</span>
//         ),
//       meta: { width: "w-[110px] min-w-[110px]", align: "text-left" },
//     },
//     {
//       accessorKey: "LOT_START_DATE",
//       header: ({ column }) => <SortHeader column={column} label="Lot Start Date" />,
//       cell: ({ getValue }) => {
//         const d = formatDate(getValue());
//         return d === "—" ? <Dash /> : <span className="tabular-nums text-gray-700">{d}</span>;
//       },
//       meta: { width: "w-[150px] min-w-[150px]", align: "text-left" },
//     },
//     {
//       accessorKey: "LOT_END_DATE",
//       header: ({ column }) => <SortHeader column={column} label="Lot End Date" />,
//       cell: ({ getValue }) => {
//         const d = formatDate(getValue());
//         return d === "—" ? <Dash /> : <span className="tabular-nums text-gray-700">{d}</span>;
//       },
//       meta: { width: "w-[150px] min-w-[150px]", align: "text-left" },
//     },
//     {
//       accessorKey: "DESCRIPTION",
//       header: () => <PlainHeader label="Description" />,
//       cell: ({ getValue }) => {
//         const v = getValue();
//         if (isMissing(v)) return <Dash />;
//         return (
//           <Tooltip>
//             <TooltipTrigger asChild>
//               <div className="truncate text-gray-500">{v}</div>
//             </TooltipTrigger>
//             <TooltipContent className="max-w-sm">{v}</TooltipContent>
//           </Tooltip>
//         );
//       },
//       // flexible column: absorbs slack, truncates with ellipsis
//       meta: { width: "w-full min-w-[240px] max-w-0", align: "text-left" },
//     },
//     {
//       id: "actions",
//       header: () => <PlainHeader label="Actions" />,
//       enableHiding: false,
//       cell: ({ row }) => {
//         const record = row.original;
//         return (
//           <div className="flex items-center justify-center gap-1">
//             <Tooltip>
//               <TooltipTrigger asChild>
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   className="h-8 w-8 hover:bg-emerald-50 hover:text-emerald-600"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     handleView(record);
//                   }}
//                 >
//                   <Eye className="h-4 w-4" />
//                   <span className="sr-only">Detail</span>
//                 </Button>
//               </TooltipTrigger>
//               <TooltipContent>View Details</TooltipContent>
//             </Tooltip>

//             {canEdit && (
//               <Tooltip>
//                 <TooltipTrigger asChild>
//                   <Button
//                     variant="ghost"
//                     size="icon"
//                     className="h-8 w-8 hover:bg-blue-50 hover:text-blue-600"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleEdit(record);
//                     }}
//                   >
//                     <IconEdit className="h-4 w-4" />
//                     <span className="sr-only">Edit</span>
//                   </Button>
//                 </TooltipTrigger>
//                 <TooltipContent>Edit</TooltipContent>
//               </Tooltip>
//             )}

//             {canDelete && (
//               <Tooltip>
//                 <TooltipTrigger asChild>
//                   <Button
//                     variant="ghost"
//                     size="icon"
//                     className="h-8 w-8 text-gray-400 hover:bg-red-50 hover:text-red-600"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleDelete(record);
//                     }}
//                     disabled={deleteMutation.isPending}
//                   >
//                     {deleteMutation.isPending ? (
//                       <Spinner className="h-4 w-4" />
//                     ) : (
//                       <Trash2 className="h-4 w-4" />
//                     )}
//                     <span className="sr-only">Delete</span>
//                   </Button>
//                 </TooltipTrigger>
//                 <TooltipContent>Delete</TooltipContent>
//               </Tooltip>
//             )}
//           </div>
//         );
//       },
//       meta: { pin: "right", width: "w-[140px] min-w-[140px]", align: "text-center" },
//     },
//   ];

//   const table = useReactTable({
//     data: filteredRecords,
//     columns,
//     onSortingChange: setSorting,
//     onColumnFiltersChange: setColumnFilters,
//     getCoreRowModel: getCoreRowModel(),
//     getPaginationRowModel: getPaginationRowModel(),
//     getSortedRowModel: getSortedRowModel(),
//     getFilteredRowModel: getFilteredRowModel(),
//     onColumnVisibilityChange: setColumnVisibility,
//     onGlobalFilterChange: setGlobalFilter,
//     state: { sorting, columnFilters, columnVisibility, globalFilter },
//   });

//   const rows = table.getRowModel().rows;
//   const pinHeader = rows.length > PIN_HEADER_MIN_ROWS;
//   const visibleColCount = table.getVisibleLeafColumns().length;

//   const sortValue = sorting[0]
//     ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
//     : "ID:desc";

//   /* ── class helpers for the desktop table ── */
//   const thClass = (meta = {}) =>
//     cn(
//       "h-11 whitespace-nowrap border-b border-gray-200 bg-gray-50 px-3",
//       meta.align,
//       meta.width,
//       meta.pin === "left" && "sticky left-0 border-r border-r-gray-200",
//       meta.pin === "right" && "sticky right-0 border-l border-l-gray-200",
//       pinHeader && "sticky top-0",
//       meta.pin ? (pinHeader ? "z-30" : "z-10") : pinHeader && "z-20"
//     );

//   const tdClass = (meta = {}, active) =>
//     cn(
//       "h-12 whitespace-nowrap border-b border-gray-100 px-3 align-middle",
//       meta.align,
//       meta.width,
//       meta.pin && "sticky z-10", // pinned cells need a solid bg
//       meta.pin === "left" && "left-0 border-r border-r-gray-200",
//       meta.pin === "right" && "right-0 border-l border-l-gray-200",
//       meta.pin && (active ? "bg-emerald-100" : "bg-white group-hover:bg-gray-50")
//     );

//   /* ───────────────────────────── render pieces ───────────────────────────── */

//   const errorState = (
//     <div className="rounded-lg border border-red-200 bg-red-50 p-6">
//       <div className="flex items-start gap-3">
//         <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600" />
//         <div>
//           <h4 className="text-sm font-medium text-red-800">Error Loading Records</h4>
//           <p className="mt-1 text-sm text-red-600">
//             {error?.message || "Failed to load chicken project records."}
//           </p>
//           <Button
//             variant="outline"
//             size="sm"
//             onClick={() => refetch()}
//             disabled={isFetching}
//             className="mt-3 border-red-200 text-red-600 hover:bg-red-50"
//           >
//             <RefreshCw className={cn("mr-2 h-3.5 w-3.5", isFetching && "animate-spin")} />
//             {isFetching ? "Retrying..." : "Retry"}
//           </Button>
//         </div>
//       </div>
//     </div>
//   );

//   const emptyState = (
//     <div className="flex flex-col items-center gap-2 py-16">
//       <Bird className="h-10 w-10 text-gray-300" />
//       <p className="text-sm font-medium text-gray-500">
//         {hasActiveFilter ? "No records match the selected filters" : "No Records Found"}
//       </p>
//       {hasActiveFilter ? (
//         <Button variant="outline" size="sm" onClick={clearFilters} className="mt-1">
//           <X className="mr-1 h-3.5 w-3.5" /> Clear filters
//         </Button>
//       ) : (
//         canCreate && (
//           <Button size="sm" onClick={() => setIsAddSheetOpen(true)} className="mt-1">
//             <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add first record
//           </Button>
//         )
//       )}
//     </div>
//   );

//   /* Desktop: ONE overflow container, plain <table> (no nested scroll) */
//   const desktopTable = (
//     <div
//       className={cn(
//         "overflow-auto rounded-xl border border-gray-200",
//         pinHeader && TABLE_MAX_H
//       )}
//     >
//       <table className="w-full min-w-[900px] border-separate border-spacing-0 text-sm">
//         <thead>
//           {table.getHeaderGroups().map((hg) => (
//             <tr key={hg.id}>
//               {hg.headers.map((h) => {
//                 const sorted = h.column.getIsSorted();
//                 return (
//                   <th
//                     key={h.id}
//                     scope="col"
//                     aria-sort={
//                       h.column.getCanSort()
//                         ? sorted === "asc"
//                           ? "ascending"
//                           : sorted === "desc"
//                           ? "descending"
//                           : "none"
//                         : undefined
//                     }
//                     className={thClass(h.column.columnDef.meta)}
//                   >
//                     {h.isPlaceholder
//                       ? null
//                       : flexRender(h.column.columnDef.header, h.getContext())}
//                   </th>
//                 );
//               })}
//             </tr>
//           ))}
//         </thead>
//         <tbody>
//           {isLoading
//             ? Array.from({ length: 6 }).map((_, i) => (
//                 <tr key={`sk-${i}`}>
//                   {table.getVisibleLeafColumns().map((col) => (
//                     <td key={col.id} className={tdClass(col.columnDef.meta, false)}>
//                       <Skeleton
//                         className={cn(
//                           "h-4",
//                           col.id === "actions" ? "mx-auto w-20" : "w-24"
//                         )}
//                       />
//                     </td>
//                   ))}
//                 </tr>
//               ))
//             : rows.map((row) => {
//                 const id = row.original.ID;
//                 const active = activeId === id;
//                 return (
//                   <tr
//                     key={row.id}
//                     tabIndex={0}
//                     aria-current={active ? "true" : undefined}
//                     onClick={() => toggleActive(id)}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" && e.target === e.currentTarget) {
//                         e.preventDefault();
//                         toggleActive(id);
//                       }
//                     }}
//                     className={cn(
//                       "group cursor-pointer outline-none transition-colors",
//                       "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-500",
//                       active ? "bg-emerald-100" : "hover:bg-gray-50"
//                     )}
//                   >
//                     {row.getVisibleCells().map((cell) => (
//                       <td
//                         key={cell.id}
//                         className={tdClass(cell.column.columnDef.meta, active)}
//                       >
//                         {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                       </td>
//                     ))}
//                   </tr>
//                 );
//               })}
//         </tbody>
//       </table>
//     </div>
//   );

//   /* Phone: restructured rows, tap = expand in place, no horizontal scroll */
//   const mobileList = (
//     <div className="space-y-3">
//       <div className="flex items-center gap-2">
//         <Label className="text-xs font-medium text-gray-500">Sort</Label>
//         <Select
//           value={sortValue}
//           onValueChange={(v) => {
//             const [id, dir] = v.split(":");
//             setSorting([{ id, desc: dir === "desc" }]);
//           }}
//         >
//           <SelectTrigger className="h-11 flex-1 border-gray-200 bg-white text-sm">
//             <SelectValue />
//           </SelectTrigger>
//           <SelectContent>
//             {SORT_OPTIONS.map((o) => (
//               <SelectItem key={o.value} value={o.value}>
//                 {o.label}
//               </SelectItem>
//             ))}
//           </SelectContent>
//         </Select>
//       </div>

//       <ul className="divide-y divide-gray-100 overflow-hidden rounded-xl border border-gray-200">
//         {isLoading
//           ? Array.from({ length: 6 }).map((_, i) => (
//               <li key={`sk-${i}`} className="space-y-2 px-4 py-3">
//                 <div className="flex justify-between">
//                   <Skeleton className="h-4 w-28" />
//                   <Skeleton className="h-4 w-14" />
//                 </div>
//                 <Skeleton className="h-3 w-40" />
//               </li>
//             ))
//           : rows.map((row) => {
//               const r = row.original;
//               const open = expandedId === r.ID;
//               return (
//                 <li key={row.id}>
//                   <button
//                     type="button"
//                     aria-expanded={open}
//                     onClick={() => setExpandedId(open ? null : r.ID)}
//                     className="flex min-h-[44px] w-full flex-col gap-1 px-4 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-400"
//                   >
//                     {/* Line 1: identity left, key value right */}
//                     <div className="flex items-center justify-between gap-3">
//                       <span className="font-mono text-sm font-semibold tabular-nums text-gray-900">
//                         {isMissing(r.CHICKEN_NUMBER) ? "—" : formatChickenNumber(r.CHICKEN_NUMBER)}
//                       </span>
//                       <span className="flex items-center gap-2 text-sm text-gray-700">
//                         <span className="font-mono tabular-nums">
//                           Lot {isMissing(r.LOT) ? "—" : r.LOT}
//                         </span>
//                         <ChevronDown
//                           className={cn(
//                             "h-4 w-4 text-gray-400 transition-transform duration-200 ease-out motion-reduce:transition-none",
//                             open && "rotate-180"
//                           )}
//                         />
//                       </span>
//                     </div>
//                     {/* Line 2: state + secondary info */}
//                     <div className="flex items-center justify-between gap-3 text-xs text-gray-500">
//                       <span>{isMissing(r.SHADE) ? "—" : r.SHADE}</span>
//                       <span className="tabular-nums">Start {formatDate(r.LOT_START_DATE)}</span>
//                     </div>
//                   </button>

//                   {/* Expand in place: only fields not already on the row + actions */}
//                   <div
//                     className={cn(
//                       "grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none",
//                       open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
//                     )}
//                   >
//                     <div className="overflow-hidden">
//                       <div className="space-y-3 px-4 pb-4">
//                         <dl className="space-y-1.5 text-sm">
//                           <div className="flex justify-between gap-4">
//                             <dt className="text-gray-500">Lot end</dt>
//                             <dd className="tabular-nums text-gray-700">{formatDate(r.LOT_END_DATE)}</dd>
//                           </div>
//                           <div className="flex justify-between gap-4">
//                             <dt className="text-gray-500">Description</dt>
//                             <dd className="line-clamp-2 text-right text-gray-700">
//                               {isMissing(r.DESCRIPTION) ? "—" : r.DESCRIPTION}
//                             </dd>
//                           </div>
//                         </dl>
//                         <div className="flex gap-2">
//                           <Button
//                             variant="outline"
//                             className="h-10 flex-1"
//                             tabIndex={open ? 0 : -1}
//                             onClick={() => handleView(r)}
//                           >
//                             <Eye className="mr-1.5 h-4 w-4" /> View
//                           </Button>
//                           {canEdit && (
//                             <Button
//                               variant="outline"
//                               className="h-10 flex-1"
//                               tabIndex={open ? 0 : -1}
//                               onClick={() => handleEdit(r)}
//                             >
//                               <IconEdit className="mr-1.5 h-4 w-4" /> Edit
//                             </Button>
//                           )}
//                           {canDelete && (
//                             <Button
//                               variant="outline"
//                               className="h-10 flex-1 text-red-600 hover:bg-red-50 hover:text-red-700"
//                               tabIndex={open ? 0 : -1}
//                               disabled={deleteMutation.isPending}
//                               onClick={() => handleDelete(r)}
//                             >
//                               <Trash2 className="mr-1.5 h-4 w-4" /> Delete
//                             </Button>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </li>
//               );
//             })}
//       </ul>
//     </div>
//   );

//   /* ──────────────────────────────── layout ──────────────────────────────── */

//   return (
//     <div className="p-4 md:p-6">
//       <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
//         {/* Header */}
//         <div className="flex flex-col justify-between gap-4 border-b border-gray-100 px-6 py-4 sm:flex-row sm:items-center">
//           <div className="flex items-center gap-3">
//             <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-700 shadow-sm">
//               <Bird size={20} className="text-white" />
//             </div>
//             <div>
//               <h2 className="text-base font-bold text-gray-900">Chicken Project</h2>
//               <p className="text-xs text-gray-400">
//                 {isLoading
//                   ? "Loading records..."
//                   : isError
//                   ? "Error loading records"
//                   : `${filteredRecords.length} of ${records.length} ${
//                       records.length === 1 ? "record" : "records"
//                     }`}
//               </p>
//             </div>
//           </div>
//           <div className="flex items-center gap-2">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => refetch()}
//               disabled={isFetching}
//               className="border-gray-200 bg-white"
//             >
//               <RefreshCw className={cn("mr-1.5 h-3.5 w-3.5", isFetching && "animate-spin")} />
//               Refresh
//             </Button>
//             {canCreate && (
//               <Button onClick={() => setIsAddSheetOpen(true)}>
//                 <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add Record
//               </Button>
//             )}
//           </div>
//         </div>

//         <div className="space-y-4 p-6">
//           {/* Filters */}
//           {!isError && (
//             <div className="flex flex-col flex-wrap gap-3 lg:flex-row lg:items-center">
//               <div className="relative w-full sm:w-64">
//                 <Input
//                   placeholder="Search records..."
//                   value={globalFilter ?? ""}
//                   onChange={(e) => setGlobalFilter(e.target.value)}
//                   className="h-9 border-gray-200 bg-white pl-9 text-sm"
//                 />
//                 <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
//               </div>

//               <div className="flex w-full items-center gap-2 sm:w-auto">
//                 <Label className="whitespace-nowrap text-xs font-medium text-gray-500">
//                   Chicken Number
//                 </Label>
//                 <div className="relative w-full sm:w-44">
//                   <Input
//                     placeholder="Filter chicken number..."
//                     value={chickenNumberFilter}
//                     onChange={(e) => setChickenNumberFilter(e.target.value)}
//                     className="h-9 border-gray-200 bg-white pr-8 text-sm focus-visible:ring-1 focus-visible:ring-emerald-300"
//                   />
//                   {chickenNumberFilter && (
//                     <button
//                       type="button"
//                       onClick={() => setChickenNumberFilter("")}
//                       className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
//                       title="Clear chicken number"
//                     >
//                       <X className="h-4 w-4" />
//                     </button>
//                   )}
//                 </div>
//               </div>

//               <div className="flex w-full items-center gap-2 sm:w-auto">
//                 <Label className="whitespace-nowrap text-xs font-medium text-gray-500">Lot</Label>
//                 <div className="w-full sm:w-40">
//                   <Select value={lotFilter} onValueChange={setLotFilter}>
//                     <SelectTrigger className="h-9 border-gray-200 bg-white text-sm focus:ring-1 focus:ring-emerald-300">
//                       <SelectValue placeholder="All lots" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="all">All Lots</SelectItem>
//                       {lotOptions.map((lot) => (
//                         <SelectItem key={lot} value={lot}>
//                           {lot}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>

//               {hasActiveFilter && (
//                 <Button
//                   variant="ghost"
//                   className="h-9 text-gray-500 hover:text-gray-800"
//                   onClick={clearFilters}
//                 >
//                   <X className="mr-1 h-4 w-4" /> Clear filters
//                 </Button>
//               )}

//               {/* Column picker only makes sense in the desktop table */}
//               {!isNarrow && (
//                 <div className="lg:ml-auto">
//                   <DropdownMenu>
//                     <DropdownMenuTrigger asChild>
//                       <Button variant="outline" className="h-9 border-gray-200 bg-white text-sm">
//                         Columns <ChevronDown className="ml-1.5 h-3.5 w-3.5" />
//                       </Button>
//                     </DropdownMenuTrigger>
//                     <DropdownMenuContent align="end" className="border-gray-200 bg-white">
//                       {table
//                         .getAllColumns()
//                         .filter((col) => col.getCanHide())
//                         .map((col) => (
//                           <DropdownMenuCheckboxItem
//                             key={col.id}
//                             className="text-sm capitalize"
//                             checked={col.getIsVisible()}
//                             onCheckedChange={(v) => col.toggleVisibility(!!v)}
//                           >
//                             {col.id.replace(/_/g, " ").toLowerCase()}
//                           </DropdownMenuCheckboxItem>
//                         ))}
//                     </DropdownMenuContent>
//                   </DropdownMenu>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Content: container-width driven (not viewport) */}
//           <div ref={containerRef}>
//             {isError
//               ? errorState
//               : !isLoading && rows.length === 0
//               ? emptyState
//               : containerWidth === null
//               ? null
//               : isNarrow
//               ? mobileList
//               : desktopTable}
//           </div>

//           {/* Pagination */}
//           {!isError && !isLoading && rows.length > 0 && (
//             <div className="border-t border-gray-100 pt-3">
//               <DataTablePagination table={table} />
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Sheets */}
//       {isAddSheetOpen && (
//         <AddChickenProjectSheet
//           open={isAddSheetOpen}
//           onOpenChange={setIsAddSheetOpen}
//           showConfirmation={showConfirmation}
//         />
//       )}
//       {isUpdateSheetOpen && (
//         <UpdateChickenProjectSheet
//           open={isUpdateSheetOpen}
//           onOpenChange={setIsUpdateSheetOpen}
//           showConfirmation={showConfirmation}
//           record={selectedRecord}
//         />
//       )}
//       <ConfirmationDialog />
//     </div>
//   );
// }

import { useState, useMemo, useRef, useEffect } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { create } from "zustand";
import {
  ArrowUp,
  ArrowDown,
  ChevronDown,
  Trash2,
  AlertCircle,
  RefreshCw,
  Bird,
  Eye,
  Search,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { IconCircleDashedPlus, IconEdit } from "@tabler/icons-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DataTablePagination } from "@/components/DataTablePagination";
import { useConfirmationDialog } from "@/hooks/useConfirmationDialog";
import { Spinner } from "@/components/ui/spinner";
import { useHasPermission } from "@/hooks/use-permission";

import { useChickenProjects, useDeleteChickenProject } from "./queries";
import AddChickenProjectSheet from "./add-chicken-sheet";
import UpdateChickenProjectSheet from "./update-chicken-sheet";

/* ─────────────────────────── constants / helpers ─────────────────────────── */

// pinned columns (2) + 3 scrolling columns × ~115px ≈ 800px (SKILL.md → Breakpoint)
const NARROW_BELOW = 800;
// Skip header pinning when a page has ~15 rows or fewer
const PIN_HEADER_MIN_ROWS = 15;
// Bounded height for the single scroll container. Adjust 22rem to your page chrome.
const TABLE_MAX_H = "max-h-[calc(100dvh-22rem)]";

const TH_TEXT = "text-xs font-semibold uppercase tracking-wider text-gray-500";

const SORT_OPTIONS = [
  { value: "ID:desc", label: "Newest first" },
  { value: "ID:asc", label: "Oldest first" },
  { value: "CHICKEN_NUMBER:asc", label: "Chicken number (low → high)" },
  { value: "CHICKEN_NUMBER:desc", label: "Chicken number (high → low)" },
  { value: "LOT_START_DATE:desc", label: "Lot start (latest)" },
  { value: "LOT_START_DATE:asc", label: "Lot start (earliest)" },
];

const formatDate = (val) => {
  if (!val) return "—";
  const isoMatch = String(val).match(/(\d{4})-(\d{2})-(\d{2})/);
  if (!isoMatch) return "—";
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const [, year, month, day] = isoMatch;
  return `${day} ${months[Number(month) - 1]} ${year}`;
};

const isMissing = (v) => v === null || v === undefined || v === "";

const Dash = () => <span className="text-gray-400">—</span>;

const formatChickenNumber = (v) =>
  Number.isFinite(Number(v)) ? Number(v).toLocaleString() : String(v);

/* Active row: one id at a time, same id again clears it (SKILL.md → Row click) */
const useActiveRowStore = create((set) => ({
  activeId: null,
  toggle: (id) => set((s) => ({ activeId: s.activeId === id ? null : id })),
  clear: () => set({ activeId: null }),
}));

function useContainerWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}

/* Sort arrow only on the active column */
function SortHeader({ column, label }) {
  const sorted = column.getIsSorted();
  return (
    <Button
      variant="ghost"
      className={cn("-ml-2 h-8 px-2 hover:text-gray-700", TH_TEXT)}
      onClick={() => column.toggleSorting(sorted === "asc")}
    >
      {label}
      {sorted === "asc" && <ArrowUp className="ml-1.5 h-3 w-3" />}
      {sorted === "desc" && <ArrowDown className="ml-1.5 h-3 w-3" />}
    </Button>
  );
}

const PlainHeader = ({ label }) => <span className={TH_TEXT}>{label}</span>;

/* ───────────────────────────────── page ───────────────────────────────── */

export default function ChickenProjectList() {
  const [sorting, setSorting] = useState([{ id: "ID", desc: true }]);
  const [columnFilters, setColumnFilters] = useState([]);
  // ID is a hidden sort-key column so the default "newest first" sort really works
  const [columnVisibility, setColumnVisibility] = useState({ ID: false });
  const [globalFilter, setGlobalFilter] = useState("");

  // ── Filters: Chicken Number (search) + Lot (dropdown) ──
  const [chickenNumberFilter, setChickenNumberFilter] = useState("");
  const [lotFilter, setLotFilter] = useState("all");

  const navigate = useNavigate();

  const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);
  const [isUpdateSheetOpen, setIsUpdateSheetOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [expandedId, setExpandedId] = useState(null); // phone: one row open at a time

  const activeId = useActiveRowStore((s) => s.activeId);
  const toggleActive = useActiveRowStore((s) => s.toggle);

  const [containerRef, containerWidth] = useContainerWidth();
  const isNarrow = containerWidth !== null && containerWidth < NARROW_BELOW;

  const { showConfirmation, ConfirmationDialog } = useConfirmationDialog();

  // ── Permissions ──
  const canCreate = useHasPermission("CHICKEN_PROJECT_CREATE");
  const canEdit = useHasPermission("CHICKEN_PROJECT_EDIT");
  const canDelete = useHasPermission("CHICKEN_PROJECT_DELETE");

  const {
    data: records = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useChickenProjects();

  const deleteMutation = useDeleteChickenProject();

  // ── Unique lot list for the dropdown ──
  const lotOptions = useMemo(() => {
    const lots = records
      .map((r) => r.LOT)
      .filter((l) => l !== null && l !== undefined && l !== "")
      .map(String);
    return [...new Set(lots)].sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true })
    );
  }, [records]);

  // ── Apply Chicken Number + Lot filters ──
  const filteredRecords = useMemo(() => {
    const chicken = chickenNumberFilter.trim().toLowerCase();
    return records.filter((r) => {
      if (lotFilter !== "all" && String(r.LOT ?? "") !== lotFilter) return false;
      if (chicken && !String(r.CHICKEN_NUMBER ?? "").toLowerCase().includes(chicken)) return false;
      return true;
    });
  }, [records, chickenNumberFilter, lotFilter]);

  const hasActiveFilter =
    chickenNumberFilter.trim() !== "" || lotFilter !== "all" || globalFilter !== "";

  const clearFilters = () => {
    setChickenNumberFilter("");
    setLotFilter("all");
    setGlobalFilter("");
  };

  const handleEdit = (record) => {
    setSelectedRecord(record);
    setIsUpdateSheetOpen(true);
  };

  const handleView = (record) => navigate(`/dashboard/chicken-project/${record.ID}`);

  const handleDelete = async (record) => {
    const confirmed = await showConfirmation({
      title: "Delete record?",
      description: `Are you sure you want to delete chicken project #${record.ID}? This action cannot be undone.`,
      confirmText: "Delete",
      cancelText: "Cancel",
      variant: "destructive",
    });
    if (confirmed) {
      try {
        await deleteMutation.mutateAsync(record.ID);
        toast.success("Record deleted successfully!");
      } catch (err) {
        toast.error(err?.message || "Failed to delete record. Please try again.");
      }
    }
  };

  /*
   * Column classification (SKILL.md → Read the table first)
   *   Identity : CHICKEN_NUMBER  → pinned left
   *   State    : SHADE
   *   Meta     : CHICKEN_TYPE_NAME, LOT
   *   Date     : LOT_START_DATE, LOT_END_DATE
   *   Meta     : DESCRIPTION     → the one flexible column
   *   Action   : actions         → pinned right
   * 8 columns → "wide": all columns kept, horizontal scroll, pinned.
   */
  const columns = [
    { accessorKey: "ID", enableHiding: false, enableGlobalFilter: false },
    {
      accessorKey: "CHICKEN_NUMBER",
      header: ({ column }) => <SortHeader column={column} label="Chicken Number" />,
      cell: ({ getValue }) => {
        const v = getValue();
        return isMissing(v) ? (
          <Dash />
        ) : (
          <span className="font-mono text-sm font-semibold tabular-nums text-gray-900">
            {formatChickenNumber(v)}
          </span>
        );
      },
      meta: { pin: "left", width: "w-[180px] min-w-[180px]", align: "text-left" },
    },
    {
      accessorKey: "SHADE",
      header: () => <PlainHeader label="Shade" />,
      cell: ({ getValue }) =>
        isMissing(getValue()) ? <Dash /> : <span className="text-gray-700">{getValue()}</span>,
      meta: { width: "w-[140px] min-w-[140px]", align: "text-left" },
    },
    {
      accessorKey: "CHICKEN_TYPE_NAME",
      header: () => <PlainHeader label="Chicken Type" />,
      cell: ({ getValue }) =>
        isMissing(getValue()) ? <Dash /> : <span className="text-gray-700">{getValue()}</span>,
      meta: { width: "w-[150px] min-w-[150px]", align: "text-left" },
    },
    {
      accessorKey: "LOT",
      header: ({ column }) => <SortHeader column={column} label="Lot" />,
      cell: ({ getValue }) =>
        isMissing(getValue()) ? (
          <Dash />
        ) : (
          <span className="font-mono tabular-nums text-gray-600">{getValue()}</span>
        ),
      meta: { width: "w-[110px] min-w-[110px]", align: "text-left" },
    },
    {
      accessorKey: "LOT_START_DATE",
      header: ({ column }) => <SortHeader column={column} label="Lot Start Date" />,
      cell: ({ getValue }) => {
        const d = formatDate(getValue());
        return d === "—" ? <Dash /> : <span className="tabular-nums text-gray-700">{d}</span>;
      },
      meta: { width: "w-[150px] min-w-[150px]", align: "text-left" },
    },
    {
      accessorKey: "LOT_END_DATE",
      header: ({ column }) => <SortHeader column={column} label="Lot End Date" />,
      cell: ({ getValue }) => {
        const d = formatDate(getValue());
        return d === "—" ? <Dash /> : <span className="tabular-nums text-gray-700">{d}</span>;
      },
      meta: { width: "w-[150px] min-w-[150px]", align: "text-left" },
    },
    {
      accessorKey: "DESCRIPTION",
      header: () => <PlainHeader label="Description" />,
      cell: ({ getValue }) => {
        const v = getValue();
        if (isMissing(v)) return <Dash />;
        return (
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="truncate text-gray-500">{v}</div>
            </TooltipTrigger>
            <TooltipContent className="max-w-sm">{v}</TooltipContent>
          </Tooltip>
        );
      },
      // flexible column: absorbs slack, truncates with ellipsis
      meta: { width: "w-full min-w-[240px] max-w-0", align: "text-left" },
    },
    {
      id: "actions",
      header: () => <PlainHeader label="Actions" />,
      enableHiding: false,
      cell: ({ row }) => {
        const record = row.original;
        return (
          <div className="flex items-center justify-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 hover:bg-emerald-50 hover:text-emerald-600"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleView(record);
                  }}
                >
                  <Eye className="h-4 w-4" />
                  <span className="sr-only">Detail</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>View Details</TooltipContent>
            </Tooltip>

            {canEdit && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 hover:bg-blue-50 hover:text-blue-600"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEdit(record);
                    }}
                  >
                    <IconEdit className="h-4 w-4" />
                    <span className="sr-only">Edit</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Edit</TooltipContent>
              </Tooltip>
            )}

            {canDelete && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-gray-400 hover:bg-red-50 hover:text-red-600"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(record);
                    }}
                    disabled={deleteMutation.isPending}
                  >
                    {deleteMutation.isPending ? (
                      <Spinner className="h-4 w-4" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                    <span className="sr-only">Delete</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Delete</TooltipContent>
              </Tooltip>
            )}
          </div>
        );
      },
      meta: { pin: "right", width: "w-[140px] min-w-[140px]", align: "text-center" },
    },
  ];

  const table = useReactTable({
    data: filteredRecords,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    // first row-e value null holeo column search-e thakbe
    getColumnCanGlobalFilter: () => true,
    onColumnVisibilityChange: setColumnVisibility,
    onGlobalFilterChange: setGlobalFilter,
    state: { sorting, columnFilters, columnVisibility, globalFilter },
  });

  const rows = table.getRowModel().rows;
  const pinHeader = rows.length > PIN_HEADER_MIN_ROWS;

  const sortValue = sorting[0]
    ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
    : "ID:desc";

  /* ── class helpers for the desktop table ── */
  const thClass = (meta = {}) =>
    cn(
      "h-11 whitespace-nowrap border-b border-gray-200 bg-gray-50 px-3",
      meta.align,
      meta.width,
      meta.pin === "left" && "sticky left-0 border-r border-r-gray-200",
      meta.pin === "right" && "sticky right-0 border-l border-l-gray-200",
      pinHeader && "sticky top-0",
      meta.pin ? (pinHeader ? "z-30" : "z-10") : pinHeader && "z-20"
    );

  const tdClass = (meta = {}, active) =>
    cn(
      "h-12 whitespace-nowrap border-b border-gray-100 px-3 align-middle",
      meta.align,
      meta.width,
      meta.pin && "sticky z-10", // pinned cells need a solid bg
      meta.pin === "left" && "left-0 border-r border-r-gray-200",
      meta.pin === "right" && "right-0 border-l border-l-gray-200",
      meta.pin && (active ? "bg-emerald-100" : "bg-white group-hover:bg-gray-50")
    );

  /* ───────────────────────────── render pieces ───────────────────────────── */

  const errorState = (
    <div className="rounded-lg border border-red-200 bg-red-50 p-6">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600" />
        <div>
          <h4 className="text-sm font-medium text-red-800">Error Loading Records</h4>
          <p className="mt-1 text-sm text-red-600">
            {error?.message || "Failed to load chicken project records."}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
            className="mt-3 border-red-200 text-red-600 hover:bg-red-50"
          >
            <RefreshCw className={cn("mr-2 h-3.5 w-3.5", isFetching && "animate-spin")} />
            {isFetching ? "Retrying..." : "Retry"}
          </Button>
        </div>
      </div>
    </div>
  );

  const emptyState = (
    <div className="flex flex-col items-center gap-2 py-16">
      <Bird className="h-10 w-10 text-gray-300" />
      <p className="text-sm font-medium text-gray-500">
        {hasActiveFilter ? "No records match the selected filters" : "No Records Found"}
      </p>
      {hasActiveFilter ? (
        <Button variant="outline" size="sm" onClick={clearFilters} className="mt-1">
          <X className="mr-1 h-3.5 w-3.5" /> Clear filters
        </Button>
      ) : (
        canCreate && (
          <Button size="sm" onClick={() => setIsAddSheetOpen(true)} className="mt-1">
            <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add first record
          </Button>
        )
      )}
    </div>
  );

  /* Desktop: ONE overflow container, plain <table> (no nested scroll) */
  const desktopTable = (
    <div
      className={cn(
        "overflow-auto rounded-xl border border-gray-200",
        pinHeader && TABLE_MAX_H
      )}
    >
      <table className="w-full min-w-[1050px] border-separate border-spacing-0 text-sm">
        <thead>
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((h) => {
                const sorted = h.column.getIsSorted();
                return (
                  <th
                    key={h.id}
                    scope="col"
                    aria-sort={
                      h.column.getCanSort()
                        ? sorted === "asc"
                          ? "ascending"
                          : sorted === "desc"
                          ? "descending"
                          : "none"
                        : undefined
                    }
                    className={thClass(h.column.columnDef.meta)}
                  >
                    {h.isPlaceholder
                      ? null
                      : flexRender(h.column.columnDef.header, h.getContext())}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <tr key={`sk-${i}`}>
                  {table.getVisibleLeafColumns().map((col) => (
                    <td key={col.id} className={tdClass(col.columnDef.meta, false)}>
                      <Skeleton
                        className={cn(
                          "h-4",
                          col.id === "actions" ? "mx-auto w-20" : "w-24"
                        )}
                      />
                    </td>
                  ))}
                </tr>
              ))
            : rows.map((row) => {
                const id = row.original.ID;
                const active = activeId === id;
                return (
                  <tr
                    key={row.id}
                    tabIndex={0}
                    aria-current={active ? "true" : undefined}
                    onClick={() => toggleActive(id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && e.target === e.currentTarget) {
                        e.preventDefault();
                        toggleActive(id);
                      }
                    }}
                    className={cn(
                      "group cursor-pointer outline-none transition-colors",
                      "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-500",
                      active ? "bg-emerald-100" : "hover:bg-gray-50"
                    )}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className={tdClass(cell.column.columnDef.meta, active)}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                );
              })}
        </tbody>
      </table>
    </div>
  );

  /* Phone: restructured rows, tap = expand in place, no horizontal scroll */
  const mobileList = (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Label className="text-xs font-medium text-gray-500">Sort</Label>
        <Select
          value={sortValue}
          onValueChange={(v) => {
            const [id, dir] = v.split(":");
            setSorting([{ id, desc: dir === "desc" }]);
          }}
        >
          <SelectTrigger className="h-11 flex-1 border-gray-200 bg-white text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <ul className="divide-y divide-gray-100 overflow-hidden rounded-xl border border-gray-200">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <li key={`sk-${i}`} className="space-y-2 px-4 py-3">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-4 w-14" />
                </div>
                <Skeleton className="h-3 w-40" />
              </li>
            ))
          : rows.map((row) => {
              const r = row.original;
              const open = expandedId === r.ID;
              return (
                <li key={row.id}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setExpandedId(open ? null : r.ID)}
                    className="flex min-h-[44px] w-full flex-col gap-1 px-4 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-400"
                  >
                    {/* Line 1: identity left, key value right */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-sm font-semibold tabular-nums text-gray-900">
                        {isMissing(r.CHICKEN_NUMBER) ? "—" : formatChickenNumber(r.CHICKEN_NUMBER)}
                      </span>
                      <span className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="font-mono tabular-nums">
                          Lot {isMissing(r.LOT) ? "—" : r.LOT}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-gray-400 transition-transform duration-200 ease-out motion-reduce:transition-none",
                            open && "rotate-180"
                          )}
                        />
                      </span>
                    </div>
                    {/* Line 2: state + secondary info */}
                    <div className="flex items-center justify-between gap-3 text-xs text-gray-500">
                      <span>{isMissing(r.SHADE) ? "—" : r.SHADE}</span>
                      <span className="tabular-nums">Start {formatDate(r.LOT_START_DATE)}</span>
                    </div>
                  </button>

                  {/* Expand in place: only fields not already on the row + actions */}
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none",
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-3 px-4 pb-4">
                        <dl className="space-y-1.5 text-sm">
                          <div className="flex justify-between gap-4">
                            <dt className="text-gray-500">Chicken type</dt>
                            <dd className="text-gray-700">
                              {isMissing(r.CHICKEN_TYPE_NAME) ? "—" : r.CHICKEN_TYPE_NAME}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-gray-500">Lot end</dt>
                            <dd className="tabular-nums text-gray-700">{formatDate(r.LOT_END_DATE)}</dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-gray-500">Description</dt>
                            <dd className="line-clamp-2 text-right text-gray-700">
                              {isMissing(r.DESCRIPTION) ? "—" : r.DESCRIPTION}
                            </dd>
                          </div>
                        </dl>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            className="h-10 flex-1"
                            tabIndex={open ? 0 : -1}
                            onClick={() => handleView(r)}
                          >
                            <Eye className="mr-1.5 h-4 w-4" /> View
                          </Button>
                          {canEdit && (
                            <Button
                              variant="outline"
                              className="h-10 flex-1"
                              tabIndex={open ? 0 : -1}
                              onClick={() => handleEdit(r)}
                            >
                              <IconEdit className="mr-1.5 h-4 w-4" /> Edit
                            </Button>
                          )}
                          {canDelete && (
                            <Button
                              variant="outline"
                              className="h-10 flex-1 text-red-600 hover:bg-red-50 hover:text-red-700"
                              tabIndex={open ? 0 : -1}
                              disabled={deleteMutation.isPending}
                              onClick={() => handleDelete(r)}
                            >
                              <Trash2 className="mr-1.5 h-4 w-4" /> Delete
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
      </ul>
    </div>
  );

  /* ──────────────────────────────── layout ──────────────────────────────── */

  return (
    <div className="p-4 md:p-6">
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 px-6 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-700 shadow-sm">
              <Bird size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900">Chicken Project</h2>
              <p className="text-xs text-gray-400">
                {isLoading
                  ? "Loading records..."
                  : isError
                  ? "Error loading records"
                  : `${filteredRecords.length} of ${records.length} ${
                      records.length === 1 ? "record" : "records"
                    }`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              disabled={isFetching}
              className="border-gray-200 bg-white"
            >
              <RefreshCw className={cn("mr-1.5 h-3.5 w-3.5", isFetching && "animate-spin")} />
              Refresh
            </Button>
            {canCreate && (
              <Button onClick={() => setIsAddSheetOpen(true)}>
                <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add Record
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-4 p-6">
          {/* Filters */}
          {!isError && (
            <div className="flex flex-col flex-wrap gap-3 lg:flex-row lg:items-center">
              <div className="relative w-full sm:w-64">
                <Input
                  placeholder="Search records..."
                  value={globalFilter ?? ""}
                  onChange={(e) => setGlobalFilter(e.target.value)}
                  className="h-9 border-gray-200 bg-white pl-9 text-sm"
                />
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              </div>

              <div className="flex w-full items-center gap-2 sm:w-auto">
                <Label className="whitespace-nowrap text-xs font-medium text-gray-500">
                  Chicken Number
                </Label>
                <div className="relative w-full sm:w-44">
                  <Input
                    placeholder="Filter chicken number..."
                    value={chickenNumberFilter}
                    onChange={(e) => setChickenNumberFilter(e.target.value)}
                    className="h-9 border-gray-200 bg-white pr-8 text-sm focus-visible:ring-1 focus-visible:ring-emerald-300"
                  />
                  {chickenNumberFilter && (
                    <button
                      type="button"
                      onClick={() => setChickenNumberFilter("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      title="Clear chicken number"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex w-full items-center gap-2 sm:w-auto">
                <Label className="whitespace-nowrap text-xs font-medium text-gray-500">Lot</Label>
                <div className="w-full sm:w-40">
                  <Select value={lotFilter} onValueChange={setLotFilter}>
                    <SelectTrigger className="h-9 border-gray-200 bg-white text-sm focus:ring-1 focus:ring-emerald-300">
                      <SelectValue placeholder="All lots" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Lots</SelectItem>
                      {lotOptions.map((lot) => (
                        <SelectItem key={lot} value={lot}>
                          {lot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {hasActiveFilter && (
                <Button
                  variant="ghost"
                  className="h-9 text-gray-500 hover:text-gray-800"
                  onClick={clearFilters}
                >
                  <X className="mr-1 h-4 w-4" /> Clear filters
                </Button>
              )}

              {/* Column picker only makes sense in the desktop table */}
              {!isNarrow && (
                <div className="lg:ml-auto">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="h-9 border-gray-200 bg-white text-sm">
                        Columns <ChevronDown className="ml-1.5 h-3.5 w-3.5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="border-gray-200 bg-white">
                      {table
                        .getAllColumns()
                        .filter((col) => col.getCanHide())
                        .map((col) => (
                          <DropdownMenuCheckboxItem
                            key={col.id}
                            className="text-sm capitalize"
                            checked={col.getIsVisible()}
                            onCheckedChange={(v) => col.toggleVisibility(!!v)}
                          >
                            {col.id.replace(/_/g, " ").toLowerCase()}
                          </DropdownMenuCheckboxItem>
                        ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              )}
            </div>
          )}

          {/* Content: container-width driven (not viewport) */}
          <div ref={containerRef}>
            {isError
              ? errorState
              : !isLoading && rows.length === 0
              ? emptyState
              : containerWidth === null
              ? null
              : isNarrow
              ? mobileList
              : desktopTable}
          </div>

          {/* Pagination */}
          {!isError && !isLoading && rows.length > 0 && (
            <div className="border-t border-gray-100 pt-3">
              <DataTablePagination table={table} />
            </div>
          )}
        </div>
      </div>

      {/* Sheets */}
      {isAddSheetOpen && (
        <AddChickenProjectSheet
          open={isAddSheetOpen}
          onOpenChange={setIsAddSheetOpen}
          showConfirmation={showConfirmation}
        />
      )}
      {isUpdateSheetOpen && (
        <UpdateChickenProjectSheet
          open={isUpdateSheetOpen}
          onOpenChange={setIsUpdateSheetOpen}
          showConfirmation={showConfirmation}
          record={selectedRecord}
        />
      )}
      <ConfirmationDialog />
    </div>
  );
}