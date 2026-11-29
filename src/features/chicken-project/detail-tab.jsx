

// // import { useState } from "react";
// // import {
// //   flexRender,
// //   getCoreRowModel,
// //   getPaginationRowModel,
// //   getSortedRowModel,
// //   useReactTable,
// // } from "@tanstack/react-table";
// // import { Trash2, ClipboardList } from "lucide-react";
// // import { toast } from "react-toastify";
// // import { IconCircleDashedPlus, IconEdit } from "@tabler/icons-react";

// // import { Button } from "@/components/ui/button";
// // import {
// //   Table,
// //   TableBody,
// //   TableCell,
// //   TableHead,
// //   TableHeader,
// //   TableRow,
// // } from "@/components/ui/table";
// // import { DataTablePagination } from "@/components/DataTablePagination";
// // import { useConfirmationDialog } from "@/hooks/useConfirmationDialog";
// // import { Spinner } from "@/components/ui/spinner";
// // import { useHasPermission } from "@/hooks/use-permission";

// // import { CHICKEN_PERMS } from "./permissions";
// // import { useChickenProjectDetails, useDeleteChickenProjectDetail } from "./queries";
// // import AddChickenProjectDetailSheet from "./add-detail-sheet";
// // import UpdateChickenProjectDetailSheet from "./update-detail-sheet";

// // const SENTINEL_DATE = "2050-12-31";

// // const formatDate = (val) => {
// //   if (!val) return "—";
// //   const isoMatch = String(val).match(/(\d{4})-(\d{2})-(\d{2})/);
// //   if (!isoMatch) return "—";
// //   const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
// //   const [, year, month, day] = isoMatch;
// //   return `${day} ${months[Number(month) - 1]} ${year}`;
// // };

// // const headerClass = "text-xs font-semibold text-gray-500 uppercase tracking-wider";

// // export default function DetailsTab({ hId }) {
// //   const [sorting, setSorting] = useState([]);
// //   const [isAddOpen, setIsAddOpen] = useState(false);
// //   const [isUpdateOpen, setIsUpdateOpen] = useState(false);
// //   const [selectedRecord, setSelectedRecord] = useState(null);

// //   const { showConfirmation, ConfirmationDialog } = useConfirmationDialog();

// //   // ── Permissions (parent chicken project er permission) ──
// //   const canCreate = useHasPermission(CHICKEN_PERMS.CREATE);
// //   const canEdit = useHasPermission(CHICKEN_PERMS.EDIT);
// //   const canDelete = useHasPermission(CHICKEN_PERMS.DELETE);

// //   const { data: records = [], isLoading } = useChickenProjectDetails(hId);
// //   const deleteMutation = useDeleteChickenProjectDetail(hId);

// //   const handleEdit = (record) => {
// //     setSelectedRecord(record);
// //     setIsUpdateOpen(true);
// //   };

// //   const handleDelete = async (record) => {
// //     const confirmed = await showConfirmation({
// //       title: "Delete detail?",
// //       description: `Are you sure you want to delete detail #${record.ID}? This action cannot be undone.`,
// //       confirmText: "Delete",
// //       cancelText: "Cancel",
// //       variant: "destructive",
// //     });
// //     if (confirmed) {
// //       try {
// //         await deleteMutation.mutateAsync(record.ID);
// //         toast.success("Detail deleted successfully!");
// //       } catch (err) {
// //         toast.error(err?.message || "Failed to delete detail. Please try again.");
// //       }
// //     }
// //   };

// //   const columns = [
// //     {
// //       accessorKey: "QTY",
// //       header: () => <div className={headerClass}>Quantity</div>,
// //       cell: ({ row }) => (
// //         <div className="font-mono text-sm font-semibold text-gray-900">
// //           {Number(row.getValue("QTY") || 0).toLocaleString()}
// //         </div>
// //       ),
// //     },
// //     {
// //       accessorKey: "FROM_DATE",
// //       header: () => <div className={headerClass}>From Date</div>,
// //       cell: ({ row }) => (
// //         <div className="text-sm text-gray-700">{formatDate(row.getValue("FROM_DATE"))}</div>
// //       ),
// //     },
// //     {
// //       accessorKey: "TO_DATE",
// //       header: () => <div className={headerClass}>To Date</div>,
// //       cell: ({ row }) => {
// //         const val = row.getValue("TO_DATE");
// //         const isOngoing = !val || String(val).startsWith(SENTINEL_DATE);
// //         if (isOngoing) {
// //           return (
// //             <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 border border-emerald-200">
// //               Current
// //             </span>
// //           );
// //         }
// //         return <div className="text-sm text-gray-700">{formatDate(val)}</div>;
// //       },
// //     },
// //     {
// //       accessorKey: "DESCRIPTION",
// //       header: () => <div className={headerClass}>Description</div>,
// //       cell: ({ row }) => (
// //         <div className="text-sm text-gray-500 max-w-xs truncate">
// //           {row.getValue("DESCRIPTION") || "—"}
// //         </div>
// //       ),
// //     },
// //     // Actions column: edit ba delete er kono ekta permission thakle-i dekhabe
// //     ...(canEdit || canDelete
// //       ? [
// //           {
// //             id: "actions",
// //             header: () => <div className={`text-right ${headerClass}`}>Actions</div>,
// //             enableHiding: false,
// //             cell: ({ row }) => {
// //               const record = row.original;
// //               return (
// //                 <div className="flex items-center justify-end gap-1">
// //                   {canEdit && (
// //                     <Button
// //                       variant="ghost"
// //                       size="icon"
// //                       className="h-8 w-8 hover:bg-blue-50 hover:text-blue-600"
// //                       onClick={() => handleEdit(record)}
// //                     >
// //                       <IconEdit className="h-4 w-4" />
// //                       <span className="sr-only">Edit</span>
// //                     </Button>
// //                   )}
// //                   {canDelete && (
// //                     <Button
// //                       variant="ghost"
// //                       size="icon"
// //                       className="h-8 w-8 hover:bg-red-50 hover:text-red-600 text-gray-400"
// //                       onClick={() => handleDelete(record)}
// //                       disabled={deleteMutation.isPending}
// //                     >
// //                       {deleteMutation.isPending ? (
// //                         <Spinner className="h-4 w-4" />
// //                       ) : (
// //                         <Trash2 className="h-4 w-4" />
// //                       )}
// //                       <span className="sr-only">Delete</span>
// //                     </Button>
// //                   )}
// //                 </div>
// //               );
// //             },
// //           },
// //         ]
// //       : []),
// //   ];

// //   const table = useReactTable({
// //     data: records,
// //     columns,
// //     onSortingChange: setSorting,
// //     getCoreRowModel: getCoreRowModel(),
// //     getPaginationRowModel: getPaginationRowModel(),
// //     getSortedRowModel: getSortedRowModel(),
// //     state: { sorting },
// //   });

// //   if (isLoading) {
// //     return (
// //       <div className="flex flex-col items-center justify-center py-16">
// //         <Spinner className="h-8 w-8 text-emerald-600 mb-3" />
// //         <p className="text-sm text-gray-400">Loading details...</p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="space-y-4">
// //       {canCreate && (
// //         <div className="flex justify-end">
// //           <Button size="sm" onClick={() => setIsAddOpen(true)}>
// //             <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add Detail
// //           </Button>
// //         </div>
// //       )}

// //       <div className="overflow-hidden rounded-xl border border-gray-200">
// //         <Table>
// //           <TableHeader className="bg-gray-50">
// //             {table.getHeaderGroups().map((hg) => (
// //               <TableRow key={hg.id}>
// //                 {hg.headers.map((h) => (
// //                   <TableHead key={h.id} className="py-2.5">
// //                     {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
// //                   </TableHead>
// //                 ))}
// //               </TableRow>
// //             ))}
// //           </TableHeader>
// //           <TableBody>
// //             {table.getRowModel().rows?.length ? (
// //               table.getRowModel().rows.map((row) => (
// //                 <TableRow key={row.id} className="hover:bg-gray-50/70 transition-colors">
// //                   {row.getVisibleCells().map((cell) => (
// //                     <TableCell key={cell.id} className="py-2.5">
// //                       {flexRender(cell.column.columnDef.cell, cell.getContext())}
// //                     </TableCell>
// //                   ))}
// //                 </TableRow>
// //               ))
// //             ) : (
// //               <TableRow>
// //                 <TableCell colSpan={columns.length} className="h-32 text-center">
// //                   <div className="flex flex-col items-center gap-2">
// //                     <ClipboardList className="h-10 w-10 text-gray-300" />
// //                     <p className="text-sm font-medium text-gray-500">No details added yet</p>
// //                     {canCreate && (
// //                       <p className="text-xs text-gray-400">Add a quantity record to get started</p>
// //                     )}
// //                   </div>
// //                 </TableCell>
// //               </TableRow>
// //             )}
// //           </TableBody>
// //         </Table>
// //       </div>
// //       <DataTablePagination table={table} />

// //       {isAddOpen && (
// //         <AddChickenProjectDetailSheet
// //           open={isAddOpen}
// //           onOpenChange={setIsAddOpen}
// //           showConfirmation={showConfirmation}
// //           hId={hId}
// //         />
// //       )}
// //       {isUpdateOpen && (
// //         <UpdateChickenProjectDetailSheet
// //           open={isUpdateOpen}
// //           onOpenChange={setIsUpdateOpen}
// //           showConfirmation={showConfirmation}
// //           record={selectedRecord}
// //           hId={hId}
// //         />
// //       )}
// //       <ConfirmationDialog />
// //     </div>
// //   );
// // }

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   flexRender,
//   getCoreRowModel,
//   getPaginationRowModel,
//   getSortedRowModel,
//   useReactTable,
// } from "@tanstack/react-table";
// import { Trash2, ClipboardList, Eye } from "lucide-react";
// import { toast } from "react-toastify";
// import { IconCircleDashedPlus, IconEdit } from "@tabler/icons-react";

// import { Button } from "@/components/ui/button";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { DataTablePagination } from "@/components/DataTablePagination";
// import { useConfirmationDialog } from "@/hooks/useConfirmationDialog";
// import { Spinner } from "@/components/ui/spinner";
// import { useHasPermission } from "@/hooks/use-permission";

// import { CHICKEN_PERMS } from "./permissions";
// import { useChickenProjectDetails, useDeleteChickenProjectDetail } from "./queries";
// import AddChickenProjectDetailSheet from "./add-detail-sheet";
// import UpdateChickenProjectDetailSheet from "./update-detail-sheet";

// const SENTINEL_DATE = "2050-12-31";

// const formatDate = (val) => {
//   if (!val) return "—";
//   const isoMatch = String(val).match(/(\d{4})-(\d{2})-(\d{2})/);
//   if (!isoMatch) return "—";
//   const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
//   const [, year, month, day] = isoMatch;
//   return `${day} ${months[Number(month) - 1]} ${year}`;
// };

// const headerClass = "text-xs font-semibold text-gray-500 uppercase tracking-wider";

// export default function DetailsTab({ hId }) {
//   const navigate = useNavigate();
//   const [sorting, setSorting] = useState([]);
//   const [isAddOpen, setIsAddOpen] = useState(false);
//   const [isUpdateOpen, setIsUpdateOpen] = useState(false);
//   const [selectedRecord, setSelectedRecord] = useState(null);

//   const { showConfirmation, ConfirmationDialog } = useConfirmationDialog();

//   // ── Permissions (parent chicken project er permission) ──
//   const canCreate = useHasPermission(CHICKEN_PERMS.CREATE);
//   const canEdit = useHasPermission(CHICKEN_PERMS.EDIT);
//   const canDelete = useHasPermission(CHICKEN_PERMS.DELETE);

//   const { data: records = [], isLoading } = useChickenProjectDetails(hId);
//   const deleteMutation = useDeleteChickenProjectDetail(hId);

//   const handleEdit = (record) => {
//     setSelectedRecord(record);
//     setIsUpdateOpen(true);
//   };

//   const handleViewMortality = (record) => {
//     navigate(`/dashboard/chicken-project/${hId}/mortality/${record.ID}`);
//   };

//   const handleDelete = async (record) => {
//     const confirmed = await showConfirmation({
//       title: "Delete detail?",
//       description: `Are you sure you want to delete detail #${record.ID}? Its mortality records will be deleted too. This action cannot be undone.`,
//       confirmText: "Delete",
//       cancelText: "Cancel",
//       variant: "destructive",
//     });
//     if (confirmed) {
//       try {
//         await deleteMutation.mutateAsync(record.ID);
//         toast.success("Detail deleted successfully!");
//       } catch (err) {
//         toast.error(err?.message || "Failed to delete detail. Please try again.");
//       }
//     }
//   };

//   const columns = [
//     {
//       accessorKey: "QTY",
//       header: () => <div className={headerClass}>Quantity</div>,
//       cell: ({ row }) => (
//         <div className="font-mono text-sm font-semibold text-gray-900">
//           {Number(row.getValue("QTY") || 0).toLocaleString()}
//         </div>
//       ),
//     },
//     {
//       accessorKey: "FROM_DATE",
//       header: () => <div className={headerClass}>From Date</div>,
//       cell: ({ row }) => (
//         <div className="text-sm text-gray-700">{formatDate(row.getValue("FROM_DATE"))}</div>
//       ),
//     },
//     {
//       accessorKey: "TO_DATE",
//       header: () => <div className={headerClass}>To Date</div>,
//       cell: ({ row }) => {
//         const val = row.getValue("TO_DATE");
//         const isOngoing = !val || String(val).startsWith(SENTINEL_DATE);
//         if (isOngoing) {
//           return (
//             <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 border border-emerald-200">
//               Current
//             </span>
//           );
//         }
//         return <div className="text-sm text-gray-700">{formatDate(val)}</div>;
//       },
//     },
//     {
//       accessorKey: "DESCRIPTION",
//       header: () => <div className={headerClass}>Description</div>,
//       cell: ({ row }) => (
//         <div className="text-sm text-gray-500 max-w-xs truncate">
//           {row.getValue("DESCRIPTION") || "—"}
//         </div>
//       ),
//     },
//     // Actions column: eye (mortality) shobar jonno, edit/delete permission onujayi
//     {
//       id: "actions",
//       header: () => <div className={`text-right ${headerClass}`}>Actions</div>,
//       enableHiding: false,
//       cell: ({ row }) => {
//         const record = row.original;
//         return (
//           <div className="flex items-center justify-end gap-1">
//             <Button
//               variant="ghost"
//               size="icon"
//               className="h-8 w-8 hover:bg-emerald-50 hover:text-emerald-600 text-gray-400"
//               onClick={() => handleViewMortality(record)}
//               title="Mortality"
//             >
//               <Eye className="h-4 w-4" />
//               <span className="sr-only">View mortality</span>
//             </Button>
//             {canEdit && (
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="h-8 w-8 hover:bg-blue-50 hover:text-blue-600"
//                 onClick={() => handleEdit(record)}
//               >
//                 <IconEdit className="h-4 w-4" />
//                 <span className="sr-only">Edit</span>
//               </Button>
//             )}
//             {canDelete && (
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="h-8 w-8 hover:bg-red-50 hover:text-red-600 text-gray-400"
//                 onClick={() => handleDelete(record)}
//                 disabled={deleteMutation.isPending}
//               >
//                 {deleteMutation.isPending ? (
//                   <Spinner className="h-4 w-4" />
//                 ) : (
//                   <Trash2 className="h-4 w-4" />
//                 )}
//                 <span className="sr-only">Delete</span>
//               </Button>
//             )}
//           </div>
//         );
//       },
//     },
//   ];

//   const table = useReactTable({
//     data: records,
//     columns,
//     onSortingChange: setSorting,
//     getCoreRowModel: getCoreRowModel(),
//     getPaginationRowModel: getPaginationRowModel(),
//     getSortedRowModel: getSortedRowModel(),
//     state: { sorting },
//   });

//   if (isLoading) {
//     return (
//       <div className="flex flex-col items-center justify-center py-16">
//         <Spinner className="h-8 w-8 text-emerald-600 mb-3" />
//         <p className="text-sm text-gray-400">Loading details...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-4">
//       {canCreate && (
//         <div className="flex justify-end">
//           <Button size="sm" onClick={() => setIsAddOpen(true)}>
//             <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add Detail
//           </Button>
//         </div>
//       )}

//       <div className="overflow-hidden rounded-xl border border-gray-200">
//         <Table>
//           <TableHeader className="bg-gray-50">
//             {table.getHeaderGroups().map((hg) => (
//               <TableRow key={hg.id}>
//                 {hg.headers.map((h) => (
//                   <TableHead key={h.id} className="py-2.5">
//                     {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
//                   </TableHead>
//                 ))}
//               </TableRow>
//             ))}
//           </TableHeader>
//           <TableBody>
//             {table.getRowModel().rows?.length ? (
//               table.getRowModel().rows.map((row) => (
//                 <TableRow key={row.id} className="hover:bg-gray-50/70 transition-colors">
//                   {row.getVisibleCells().map((cell) => (
//                     <TableCell key={cell.id} className="py-2.5">
//                       {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                     </TableCell>
//                   ))}
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={columns.length} className="h-32 text-center">
//                   <div className="flex flex-col items-center gap-2">
//                     <ClipboardList className="h-10 w-10 text-gray-300" />
//                     <p className="text-sm font-medium text-gray-500">No details added yet</p>
//                     {canCreate && (
//                       <p className="text-xs text-gray-400">Add a quantity record to get started</p>
//                     )}
//                   </div>
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </div>
//       <DataTablePagination table={table} />

//       {isAddOpen && (
//         <AddChickenProjectDetailSheet
//           open={isAddOpen}
//           onOpenChange={setIsAddOpen}
//           showConfirmation={showConfirmation}
//           hId={hId}
//         />
//       )}
//       {isUpdateOpen && (
//         <UpdateChickenProjectDetailSheet
//           open={isUpdateOpen}
//           onOpenChange={setIsUpdateOpen}
//           showConfirmation={showConfirmation}
//           record={selectedRecord}
//           hId={hId}
//         />
//       )}
//       <ConfirmationDialog />
//     </div>
//   );
// }


import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { create } from "zustand";
import {
  Trash2,
  ClipboardList,
  Eye,
  ArrowUp,
  ArrowDown,
  ChevronDown,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { toast } from "react-toastify";
import { IconCircleDashedPlus, IconEdit } from "@tabler/icons-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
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

import { CHICKEN_PERMS } from "./permissions";
import { useChickenProjectDetails, useDeleteChickenProjectDetail } from "./queries";
import AddChickenProjectDetailSheet from "./add-detail-sheet";
import UpdateChickenProjectDetailSheet from "./update-detail-sheet";

/* ─────────────────────────── constants / helpers ─────────────────────────── */

const SENTINEL_DATE = "2050-12-31";

/*
 * Narrow table (4 data columns + actions): no pinning, no horizontal scroll.
 * Switch to phone rows when the container can't fit
 * qty 120 + from 150 + to 150 + description min 160 + actions 130 ≈ 710.
 */
const NARROW_BELOW = 700;

const TH_TEXT = "text-xs font-semibold uppercase tracking-wider text-gray-500";

const SORT_OPTIONS = [
  { value: "none", label: "Default order" },
  { value: "FROM_DATE:desc", label: "From date (latest)" },
  { value: "FROM_DATE:asc", label: "From date (earliest)" },
  { value: "QTY:desc", label: "Quantity (high → low)" },
  { value: "QTY:asc", label: "Quantity (low → high)" },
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
const isOngoing = (val) => !val || String(val).startsWith(SENTINEL_DATE);
const formatQty = (v) => (isMissing(v) ? "—" : Number(v).toLocaleString());

const Dash = () => <span className="text-gray-400">—</span>;

/* Status = color + text (never color alone) */
const CurrentBadge = () => (
  <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
    Current
  </span>
);

/* Active row: one id at a time, same id again clears it */
const useActiveRowStore = create((set) => ({
  activeId: null,
  toggle: (id) => set((s) => ({ activeId: s.activeId === id ? null : id })),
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
function SortHeader({ column, label, align = "left" }) {
  const sorted = column.getIsSorted();
  return (
    <Button
      variant="ghost"
      className={cn(
        "h-8 px-2 hover:text-gray-700",
        align === "right" ? "-mr-2" : "-ml-2",
        TH_TEXT
      )}
      onClick={() => column.toggleSorting(sorted === "asc")}
    >
      {label}
      {sorted === "asc" && <ArrowUp className="ml-1.5 h-3 w-3" />}
      {sorted === "desc" && <ArrowDown className="ml-1.5 h-3 w-3" />}
    </Button>
  );
}

const PlainHeader = ({ label }) => <span className={TH_TEXT}>{label}</span>;

/* ───────────────────────────────── component ───────────────────────────────── */

export default function DetailsTab({ hId }) {
  const navigate = useNavigate();
  const [sorting, setSorting] = useState([]);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [expandedId, setExpandedId] = useState(null); // phone: one row open at a time

  const activeId = useActiveRowStore((s) => s.activeId);
  const toggleActive = useActiveRowStore((s) => s.toggle);

  const [containerRef, containerWidth] = useContainerWidth();
  const isNarrow = containerWidth !== null && containerWidth < NARROW_BELOW;

  const { showConfirmation, ConfirmationDialog } = useConfirmationDialog();

  // ── Permissions (parent chicken project er permission) ──
  const canCreate = useHasPermission(CHICKEN_PERMS.CREATE);
  const canEdit = useHasPermission(CHICKEN_PERMS.EDIT);
  const canDelete = useHasPermission(CHICKEN_PERMS.DELETE);

  const {
    data: records = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useChickenProjectDetails(hId);
  const deleteMutation = useDeleteChickenProjectDetail(hId);

  const handleEdit = (record) => {
    setSelectedRecord(record);
    setIsUpdateOpen(true);
  };

  const handleViewMortality = (record) => {
    navigate(`/dashboard/chicken-project/${hId}/mortality/${record.ID}`);
  };

  const handleDelete = async (record) => {
    const confirmed = await showConfirmation({
      title: "Delete detail?",
      description: `Are you sure you want to delete detail #${record.ID}? Its mortality records will be deleted too. This action cannot be undone.`,
      confirmText: "Delete",
      cancelText: "Cancel",
      variant: "destructive",
    });
    if (confirmed) {
      try {
        await deleteMutation.mutateAsync(record.ID);
        toast.success("Detail deleted successfully!");
      } catch (err) {
        toast.error(err?.message || "Failed to delete detail. Please try again.");
      }
    }
  };

  /*
   * Column classification
   *   Value : QTY               → right-aligned, tabular-nums
   *   Date  : FROM_DATE, TO_DATE (TO_DATE shows "Current" status badge)
   *   Meta  : DESCRIPTION       → the one flexible column
   *   Action: actions           → centered, always visible
   */
  const columns = [
    {
      accessorKey: "QTY",
      header: ({ column }) => <SortHeader column={column} label="Quantity" align="right" />,
      cell: ({ getValue }) =>
        isMissing(getValue()) ? (
          <Dash />
        ) : (
          <span className="font-mono text-sm font-semibold tabular-nums text-gray-900">
            {formatQty(getValue())}
          </span>
        ),
      meta: { width: "w-[120px]", align: "text-right" },
    },
    {
      accessorKey: "FROM_DATE",
      header: ({ column }) => <SortHeader column={column} label="From Date" />,
      cell: ({ getValue }) => {
        const d = formatDate(getValue());
        return d === "—" ? <Dash /> : <span className="tabular-nums text-gray-700">{d}</span>;
      },
      meta: { width: "w-[150px]", align: "text-left" },
    },
    {
      accessorKey: "TO_DATE",
      header: ({ column }) => <SortHeader column={column} label="To Date" />,
      cell: ({ getValue }) => {
        const val = getValue();
        return isOngoing(val) ? (
          <CurrentBadge />
        ) : (
          <span className="tabular-nums text-gray-700">{formatDate(val)}</span>
        );
      },
      meta: { width: "w-[150px]", align: "text-left" },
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
      meta: { width: "w-full min-w-[160px] max-w-0", align: "text-left" },
    },
    // Eye (mortality) shobar jonno, edit/delete permission onujayi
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
                  className="h-8 w-8 text-gray-400 hover:bg-emerald-50 hover:text-emerald-600"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewMortality(record);
                  }}
                >
                  <Eye className="h-4 w-4" />
                  <span className="sr-only">View mortality</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Mortality</TooltipContent>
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
      meta: { width: "w-[130px]", align: "text-center" },
    },
  ];

  const table = useReactTable({
    data: records,
    columns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: { sorting },
  });

  const rows = table.getRowModel().rows;

  const sortValue = sorting[0]
    ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
    : "none";

  const thClass = (meta = {}) =>
    cn(
      "h-11 whitespace-nowrap border-b border-gray-200 bg-gray-50 px-3",
      meta.align,
      meta.width
    );
  const tdClass = (meta = {}) =>
    cn(
      "h-12 whitespace-nowrap border-b border-gray-100 px-3 align-middle",
      meta.align,
      meta.width
    );

  /* ───────────────────────────── states ───────────────────────────── */

  const errorState = (
    <div className="rounded-lg border border-red-200 bg-red-50 p-6">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600" />
        <div>
          <h4 className="text-sm font-medium text-red-800">Error Loading Details</h4>
          <p className="mt-1 text-sm text-red-600">
            {error?.message || "Failed to load details."}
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
    <div className="flex flex-col items-center gap-2 rounded-xl border border-gray-200 py-14">
      <ClipboardList className="h-10 w-10 text-gray-300" />
      <p className="text-sm font-medium text-gray-500">No details added yet</p>
      {canCreate && (
        <Button size="sm" onClick={() => setIsAddOpen(true)} className="mt-1">
          <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add first detail
        </Button>
      )}
    </div>
  );

  /* ───────────────────────────── desktop ───────────────────────────── */

  const desktopTable = (
    <div className="overflow-hidden rounded-xl border border-gray-200">
      <table className="w-full text-sm">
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
            ? Array.from({ length: 5 }).map((_, i) => (
                <tr key={`sk-${i}`}>
                  {table.getVisibleLeafColumns().map((col) => {
                    const align = col.columnDef.meta?.align;
                    return (
                      <td key={col.id} className={tdClass(col.columnDef.meta)}>
                        <Skeleton
                          className={cn(
                            "h-4 w-20",
                            align === "text-right" && "ml-auto",
                            align === "text-center" && "mx-auto"
                          )}
                        />
                      </td>
                    );
                  })}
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
                      "cursor-pointer outline-none transition-colors",
                      "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-500",
                      active ? "bg-emerald-100" : "hover:bg-gray-50"
                    )}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className={tdClass(cell.column.columnDef.meta)}>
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

  /* ───────────────────────────── phone ───────────────────────────── */

  const mobileList = (
    <div className="space-y-3">
      <Select
        value={sortValue}
        onValueChange={(v) => {
          if (v === "none") return setSorting([]);
          const [id, dir] = v.split(":");
          setSorting([{ id, desc: dir === "desc" }]);
        }}
      >
        <SelectTrigger className="h-11 border-gray-200 bg-white text-sm">
          <SelectValue placeholder="Sort" />
        </SelectTrigger>
        <SelectContent>
          {SORT_OPTIONS.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <ul className="divide-y divide-gray-100 overflow-hidden rounded-xl border border-gray-200">
        {isLoading
          ? Array.from({ length: 5 }).map((_, i) => (
              <li key={`sk-${i}`} className="space-y-2 px-4 py-3">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-4 w-14" />
                </div>
                <Skeleton className="h-3 w-24" />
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
                    {/* Line 1: identity (period start) left, key value (qty) right */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-gray-900">
                        <span className="text-gray-500">From </span>
                        <span className="font-semibold tabular-nums">{formatDate(r.FROM_DATE)}</span>
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-sm font-semibold tabular-nums text-gray-900">
                          {formatQty(r.QTY)}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-gray-400 transition-transform duration-200 ease-out motion-reduce:transition-none",
                            open && "rotate-180"
                          )}
                        />
                      </span>
                    </div>
                    {/* Line 2: state */}
                    <div className="text-xs text-gray-500">
                      {isOngoing(r.TO_DATE) ? (
                        <CurrentBadge />
                      ) : (
                        <span className="tabular-nums">To {formatDate(r.TO_DATE)}</span>
                      )}
                    </div>
                  </button>

                  <div
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none",
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-3 px-4 pb-4">
                        <dl className="text-sm">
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
                            onClick={() => handleViewMortality(r)}
                          >
                            <Eye className="mr-1.5 h-4 w-4" /> Mortality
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

  /* ───────────────────────────── layout ───────────────────────────── */

  return (
    <div className="space-y-4">
      {canCreate && !isError && (
        <div className="flex justify-end">
          <Button size="sm" onClick={() => setIsAddOpen(true)}>
            <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add Detail
          </Button>
        </div>
      )}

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

      {!isError && !isLoading && rows.length > 0 && <DataTablePagination table={table} />}

      {isAddOpen && (
        <AddChickenProjectDetailSheet
          open={isAddOpen}
          onOpenChange={setIsAddOpen}
          showConfirmation={showConfirmation}
          hId={hId}
        />
      )}
      {isUpdateOpen && (
        <UpdateChickenProjectDetailSheet
          open={isUpdateOpen}
          onOpenChange={setIsUpdateOpen}
          showConfirmation={showConfirmation}
          record={selectedRecord}
          hId={hId}
        />
      )}
      <ConfirmationDialog />
    </div>
  );
}