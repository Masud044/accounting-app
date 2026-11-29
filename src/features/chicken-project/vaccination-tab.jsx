

// // import { useState } from "react";
// // import {
// //   flexRender,
// //   getCoreRowModel,
// //   getPaginationRowModel,
// //   getSortedRowModel,
// //   useReactTable,
// // } from "@tanstack/react-table";
// // import { Trash2, Syringe, AlertTriangle } from "lucide-react";
// // import { toast } from "react-toastify";
// // import { IconCircleDashedPlus, IconEdit } from "@tabler/icons-react";

// // import { Button } from "@/components/ui/button";
// // import { Badge } from "@/components/ui/badge";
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
// // import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from "@/components/ui/empty";
// // import { useHasPermission } from "@/hooks/use-permission";

// // import { useChickenProjectVaccination, useDeleteVaccination } from "./queries";
// // import AddVaccinationSheet from "./add-vaccination-sheet";
// // import UpdateVaccinationSheet from "./update-vaccination-sheet";

// // const formatDate = (val) => {
// //   if (!val) return "—";
// //   const isoMatch = String(val).match(/(\d{4})-(\d{2})-(\d{2})/);
// //   if (!isoMatch) return "—";
// //   const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
// //   const [, year, month, day] = isoMatch;
// //   return `${day} ${months[Number(month) - 1]} ${year}`;
// // };

// // // Next dose due within 7 days gets flagged
// // const isDueSoon = (val) => {
// //   if (!val) return false;
// //   const due = new Date(val);
// //   const diffDays = (due - new Date()) / (1000 * 60 * 60 * 24);
// //   return diffDays >= 0 && diffDays <= 7;
// // };

// // export default function VaccinationTab({ hid }) {
// //   const [sorting, setSorting] = useState([]);
// //   const [isAddOpen, setIsAddOpen] = useState(false);
// //   const [isUpdateOpen, setIsUpdateOpen] = useState(false);
// //   const [selectedRecord, setSelectedRecord] = useState(null);

// //   const { showConfirmation, ConfirmationDialog } = useConfirmationDialog();

// //   // ── Permissions ──
// //   const canCreate = useHasPermission("CHICKEN_VACCINATION_CREATE");
// //   const canEdit = useHasPermission("CHICKEN_VACCINATION_EDIT");
// //   const canDelete = useHasPermission("CHICKEN_VACCINATION_DELETE");

// //   const { data: records = [], isLoading } = useChickenProjectVaccination(hid);
// //   const deleteMutation = useDeleteVaccination(hid);

// //   const handleEdit = (record) => {
// //     setSelectedRecord(record);
// //     setIsUpdateOpen(true);
// //   };

// //   const handleDelete = async (record) => {
// //     const confirmed = await showConfirmation({
// //       title: "Delete vaccination record?",
// //       description: `Are you sure you want to delete this vaccination record (${record.VACCIN_NAME})? This action cannot be undone.`,
// //       confirmText: "Delete",
// //       cancelText: "Cancel",
// //       variant: "destructive",
// //     });
// //     if (confirmed) {
// //       try {
// //         await deleteMutation.mutateAsync(record.ID);
// //         toast.success("Vaccination record deleted successfully!");
// //       } catch (err) {
// //         toast.error(err?.message || "Failed to delete vaccination record. Please try again.");
// //       }
// //     }
// //   };

// //   const columns = [
// //     {
// //       accessorKey: "VACCIN_NAME",
// //       header: () => (
// //         <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Vaccine</div>
// //       ),
// //       cell: ({ row }) => (
// //         <div className="font-semibold text-sm text-gray-900">{row.getValue("VACCIN_NAME")}</div>
// //       ),
// //     },
// //     {
// //       accessorKey: "DOSES",
// //       header: () => (
// //         <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Doses</div>
// //       ),
// //       cell: ({ row }) => (
// //         <div className="text-sm text-gray-600">{row.getValue("DOSES") || "—"}</div>
// //       ),
// //     },
// //     {
// //       accessorKey: "VACCIN_DATE",
// //       header: () => (
// //         <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Vaccination Date</div>
// //       ),
// //       cell: ({ row }) => (
// //         <div className="text-sm text-gray-700">{formatDate(row.getValue("VACCIN_DATE"))}</div>
// //       ),
// //     },
// //     {
// //       accessorKey: "NEXT_VACCIN_DATE",
// //       header: () => (
// //         <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Next Due</div>
// //       ),
// //       cell: ({ row }) => {
// //         const val = row.getValue("NEXT_VACCIN_DATE");
// //         const dueSoon = isDueSoon(val);
// //         return (
// //           <div className="flex items-center gap-2">
// //             <span className="text-sm text-gray-700">{formatDate(val)}</span>
// //             {dueSoon && (
// //               <Badge variant="destructive" className="flex items-center gap-1 text-xs">
// //                 <AlertTriangle className="h-3 w-3" /> Due soon
// //               </Badge>
// //             )}
// //           </div>
// //         );
// //       },
// //     },
// //     // ── Actions column: only rendered if user has at least one of edit/delete ──
// //     ...(canEdit || canDelete
// //       ? [
// //           {
// //             id: "actions",
// //             header: () => (
// //               <div className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</div>
// //             ),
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
// //                       {deleteMutation.isPending
// //                         ? <Spinner className="h-4 w-4" />
// //                         : <Trash2 className="h-4 w-4" />}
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
// //         <p className="text-sm text-gray-400">Loading vaccination records...</p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="space-y-4">
// //       <div className="flex justify-end">
// //         {canCreate && (
// //           <Button 
// //             size="sm" 
// //             onClick={() => setIsAddOpen(true)}
          
// //           >
// //             <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add Vaccination
// //           </Button>
// //         )}
// //       </div>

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
// //                     <Syringe className="h-10 w-10 text-gray-300" />
// //                     <p className="text-sm font-medium text-gray-500">No vaccination records yet</p>
// //                     <p className="text-xs text-gray-400">Add the first vaccine record for this batch</p>
// //                   </div>
// //                 </TableCell>
// //               </TableRow>
// //             )}
// //           </TableBody>
// //         </Table>
// //       </div>
// //       <DataTablePagination table={table} />

// //       {isAddOpen && (
// //         <AddVaccinationSheet
// //           open={isAddOpen}
// //           onOpenChange={setIsAddOpen}
// //           showConfirmation={showConfirmation}
// //           hid={hid}
// //         />
// //       )}
// //       {isUpdateOpen && (
// //         <UpdateVaccinationSheet
// //           open={isUpdateOpen}
// //           onOpenChange={setIsUpdateOpen}
// //           showConfirmation={showConfirmation}
// //           record={selectedRecord}
// //           hid={hid}
// //         />
// //       )}
// //       <ConfirmationDialog />
// //     </div>
// //   );
// // }

// import { useState } from "react";
// import {
//   flexRender,
//   getCoreRowModel,
//   getPaginationRowModel,
//   getSortedRowModel,
//   useReactTable,
// } from "@tanstack/react-table";
// import { Trash2, Syringe, AlertTriangle } from "lucide-react";
// import { toast } from "react-toastify";
// import { IconCircleDashedPlus, IconEdit } from "@tabler/icons-react";

// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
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
// import { useChickenProjectVaccination, useDeleteVaccination } from "./queries";
// import AddVaccinationSheet from "./add-vaccination-sheet";
// import UpdateVaccinationSheet from "./update-vaccination-sheet";

// const formatDate = (val) => {
//   if (!val) return "—";
//   const isoMatch = String(val).match(/(\d{4})-(\d{2})-(\d{2})/);
//   if (!isoMatch) return "—";
//   const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
//   const [, year, month, day] = isoMatch;
//   return `${day} ${months[Number(month) - 1]} ${year}`;
// };

// // Next dose due within 7 days gets flagged
// const isDueSoon = (val) => {
//   if (!val) return false;
//   const due = new Date(val);
//   const diffDays = (due - new Date()) / (1000 * 60 * 60 * 24);
//   return diffDays >= 0 && diffDays <= 7;
// };

// const headerClass = "text-xs font-semibold text-gray-500 uppercase tracking-wider";

// export default function VaccinationTab({ hid }) {
//   const [sorting, setSorting] = useState([]);
//   const [isAddOpen, setIsAddOpen] = useState(false);
//   const [isUpdateOpen, setIsUpdateOpen] = useState(false);
//   const [selectedRecord, setSelectedRecord] = useState(null);

//   const { showConfirmation, ConfirmationDialog } = useConfirmationDialog();

//   // ── Permissions (parent chicken project er permission) ──
//   const canCreate = useHasPermission(CHICKEN_PERMS.CREATE);
//   const canEdit = useHasPermission(CHICKEN_PERMS.EDIT);
//   const canDelete = useHasPermission(CHICKEN_PERMS.DELETE);

//   const { data: records = [], isLoading } = useChickenProjectVaccination(hid);
//   const deleteMutation = useDeleteVaccination(hid);

//   const handleEdit = (record) => {
//     setSelectedRecord(record);
//     setIsUpdateOpen(true);
//   };

//   const handleDelete = async (record) => {
//     const confirmed = await showConfirmation({
//       title: "Delete vaccination record?",
//       description: `Are you sure you want to delete this vaccination record (${record.VACCIN_NAME})? This action cannot be undone.`,
//       confirmText: "Delete",
//       cancelText: "Cancel",
//       variant: "destructive",
//     });
//     if (confirmed) {
//       try {
//         await deleteMutation.mutateAsync(record.ID);
//         toast.success("Vaccination record deleted successfully!");
//       } catch (err) {
//         toast.error(err?.message || "Failed to delete vaccination record. Please try again.");
//       }
//     }
//   };

//   const columns = [
//     {
//       accessorKey: "VACCIN_NAME",
//       header: () => <div className={headerClass}>Vaccine</div>,
//       cell: ({ row }) => (
//         <div className="font-semibold text-sm text-gray-900">{row.getValue("VACCIN_NAME")}</div>
//       ),
//     },
//     {
//       accessorKey: "DOSES",
//       header: () => <div className={headerClass}>Doses</div>,
//       cell: ({ row }) => (
//         <div className="text-sm text-gray-600">{row.getValue("DOSES") || "—"}</div>
//       ),
//     },
//     {
//       accessorKey: "VACCIN_DATE",
//       header: () => <div className={headerClass}>Vaccination Date</div>,
//       cell: ({ row }) => (
//         <div className="text-sm text-gray-700">{formatDate(row.getValue("VACCIN_DATE"))}</div>
//       ),
//     },
//     {
//       accessorKey: "NEXT_VACCIN_DATE",
//       header: () => <div className={headerClass}>Next Due</div>,
//       cell: ({ row }) => {
//         const val = row.getValue("NEXT_VACCIN_DATE");
//         return (
//           <div className="flex items-center gap-2">
//             <span className="text-sm text-gray-700">{formatDate(val)}</span>
//             {isDueSoon(val) && (
//               <Badge variant="destructive" className="flex items-center gap-1 text-xs">
//                 <AlertTriangle className="h-3 w-3" /> Due soon
//               </Badge>
//             )}
//           </div>
//         );
//       },
//     },
//     // Actions column: edit ba delete er kono ekta permission thakle-i dekhabe
//     ...(canEdit || canDelete
//       ? [
//           {
//             id: "actions",
//             header: () => <div className={`text-right ${headerClass}`}>Actions</div>,
//             enableHiding: false,
//             cell: ({ row }) => {
//               const record = row.original;
//               return (
//                 <div className="flex items-center justify-end gap-1">
//                   {canEdit && (
//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       className="h-8 w-8 hover:bg-blue-50 hover:text-blue-600"
//                       onClick={() => handleEdit(record)}
//                     >
//                       <IconEdit className="h-4 w-4" />
//                       <span className="sr-only">Edit</span>
//                     </Button>
//                   )}
//                   {canDelete && (
//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       className="h-8 w-8 hover:bg-red-50 hover:text-red-600 text-gray-400"
//                       onClick={() => handleDelete(record)}
//                       disabled={deleteMutation.isPending}
//                     >
//                       {deleteMutation.isPending ? (
//                         <Spinner className="h-4 w-4" />
//                       ) : (
//                         <Trash2 className="h-4 w-4" />
//                       )}
//                       <span className="sr-only">Delete</span>
//                     </Button>
//                   )}
//                 </div>
//               );
//             },
//           },
//         ]
//       : []),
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
//         <p className="text-sm text-gray-400">Loading vaccination records...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-4">
//       {canCreate && (
//         <div className="flex justify-end">
//           <Button size="sm" onClick={() => setIsAddOpen(true)}>
//             <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add Vaccination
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
//                     <Syringe className="h-10 w-10 text-gray-300" />
//                     <p className="text-sm font-medium text-gray-500">No vaccination records yet</p>
//                     {canCreate && (
//                       <p className="text-xs text-gray-400">Add the first vaccine record for this batch</p>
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
//         <AddVaccinationSheet
//           open={isAddOpen}
//           onOpenChange={setIsAddOpen}
//           showConfirmation={showConfirmation}
//           hid={hid}
//         />
//       )}
//       {isUpdateOpen && (
//         <UpdateVaccinationSheet
//           open={isUpdateOpen}
//           onOpenChange={setIsUpdateOpen}
//           showConfirmation={showConfirmation}
//           record={selectedRecord}
//           hid={hid}
//         />
//       )}
//       <ConfirmationDialog />
//     </div>
//   );
// }

import { useState, useRef, useEffect } from "react";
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
  Syringe,
  AlertTriangle,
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
import { Badge } from "@/components/ui/badge";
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
import { useChickenProjectVaccination, useDeleteVaccination } from "./queries";
import AddVaccinationSheet from "./add-vaccination-sheet";
import UpdateVaccinationSheet from "./update-vaccination-sheet";

/* ─────────────────────────── constants / helpers ─────────────────────────── */

/*
 * Narrow table (4 data columns + actions): no pinning, no horizontal scroll.
 * Switch to phone rows when the container can't fit
 * vaccine 200 + doses 100 + date 150 + next due 220 (with badge) + actions 100 ≈ 770.
 */
const NARROW_BELOW = 760;

const TH_TEXT = "text-xs font-semibold uppercase tracking-wider text-gray-500";

const SORT_OPTIONS = [
  { value: "none", label: "Default order" },
  { value: "VACCIN_NAME:asc", label: "Vaccine (A → Z)" },
  { value: "VACCIN_DATE:desc", label: "Vaccination date (latest)" },
  { value: "VACCIN_DATE:asc", label: "Vaccination date (earliest)" },
  { value: "NEXT_VACCIN_DATE:asc", label: "Next due (soonest)" },
  { value: "NEXT_VACCIN_DATE:desc", label: "Next due (latest)" },
];

const formatDate = (val) => {
  if (!val) return "—";
  const isoMatch = String(val).match(/(\d{4})-(\d{2})-(\d{2})/);
  if (!isoMatch) return "—";
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const [, year, month, day] = isoMatch;
  return `${day} ${months[Number(month) - 1]} ${year}`;
};

// Next dose due within 7 days gets flagged
const isDueSoon = (val) => {
  if (!val) return false;
  const due = new Date(val);
  const diffDays = (due - new Date()) / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays <= 7;
};

const isMissing = (v) => v === null || v === undefined || v === "";

const Dash = () => <span className="text-gray-400">—</span>;

/* Status = color + icon + text (never color alone) */
const DueSoonBadge = () => (
  <Badge variant="destructive" className="flex items-center gap-1 text-xs">
    <AlertTriangle className="h-3 w-3" /> Due soon
  </Badge>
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

export default function VaccinationTab({ hid }) {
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
  const hasActions = canEdit || canDelete;

  const {
    data: records = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useChickenProjectVaccination(hid);
  const deleteMutation = useDeleteVaccination(hid);

  const handleEdit = (record) => {
    setSelectedRecord(record);
    setIsUpdateOpen(true);
  };

  const handleDelete = async (record) => {
    const confirmed = await showConfirmation({
      title: "Delete vaccination record?",
      description: `Are you sure you want to delete this vaccination record (${record.VACCIN_NAME})? This action cannot be undone.`,
      confirmText: "Delete",
      cancelText: "Cancel",
      variant: "destructive",
    });
    if (confirmed) {
      try {
        await deleteMutation.mutateAsync(record.ID);
        toast.success("Vaccination record deleted successfully!");
      } catch (err) {
        toast.error(err?.message || "Failed to delete vaccination record. Please try again.");
      }
    }
  };

  /*
   * Column classification
   *   Identity: VACCIN_NAME                      → left, first, semibold
   *   Value   : DOSES                            → right-aligned, tabular-nums
   *   Date    : VACCIN_DATE, NEXT_VACCIN_DATE    (next due carries the "Due soon" state)
   *   Action  : actions                          → centered, always visible
   */
  const columns = [
    {
      accessorKey: "VACCIN_NAME",
      header: ({ column }) => <SortHeader column={column} label="Vaccine" />,
      cell: ({ getValue }) =>
        isMissing(getValue()) ? (
          <Dash />
        ) : (
          <div className="truncate text-sm font-semibold text-gray-900">{getValue()}</div>
        ),
      // flexible column: absorbs slack, truncates with ellipsis
      meta: { width: "w-full min-w-[160px] max-w-0", align: "text-left" },
    },
    {
      accessorKey: "DOSES",
      header: () => <PlainHeader label="Doses" />,
      cell: ({ getValue }) =>
        isMissing(getValue()) ? (
          <Dash />
        ) : (
          <span className="tabular-nums text-gray-600">{getValue()}</span>
        ),
      meta: { width: "w-[100px]", align: "text-right" },
    },
    {
      accessorKey: "VACCIN_DATE",
      header: ({ column }) => <SortHeader column={column} label="Vaccination Date" />,
      cell: ({ getValue }) => {
        const d = formatDate(getValue());
        return d === "—" ? <Dash /> : <span className="tabular-nums text-gray-700">{d}</span>;
      },
      meta: { width: "w-[170px]", align: "text-left" },
    },
    {
      accessorKey: "NEXT_VACCIN_DATE",
      header: ({ column }) => <SortHeader column={column} label="Next Due" />,
      cell: ({ getValue }) => {
        const val = getValue();
        const d = formatDate(val);
        return (
          <div className="flex items-center gap-2">
            {d === "—" ? <Dash /> : <span className="tabular-nums text-gray-700">{d}</span>}
            {isDueSoon(val) && <DueSoonBadge />}
          </div>
        );
      },
      meta: { width: "w-[230px]", align: "text-left" },
    },
    // Actions column: edit ba delete er kono ekta permission thakle-i dekhabe
    ...(hasActions
      ? [
          {
            id: "actions",
            header: () => <PlainHeader label="Actions" />,
            enableHiding: false,
            cell: ({ row }) => {
              const record = row.original;
              return (
                <div className="flex items-center justify-center gap-1">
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
            meta: { width: "w-[110px]", align: "text-center" },
          },
        ]
      : []),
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
          <h4 className="text-sm font-medium text-red-800">Error Loading Vaccination Records</h4>
          <p className="mt-1 text-sm text-red-600">
            {error?.message || "Failed to load vaccination records."}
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
      <Syringe className="h-10 w-10 text-gray-300" />
      <p className="text-sm font-medium text-gray-500">No vaccination records yet</p>
      {canCreate && (
        <Button size="sm" onClick={() => setIsAddOpen(true)} className="mt-1">
          <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add first vaccination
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
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="h-3 w-28" />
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
                    {/* Line 1: identity left, key value (next due) right */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="line-clamp-2 text-sm font-semibold text-gray-900">
                        {isMissing(r.VACCIN_NAME) ? "—" : r.VACCIN_NAME}
                      </span>
                      <span className="flex flex-shrink-0 items-center gap-2 text-sm tabular-nums text-gray-700">
                        Due {formatDate(r.NEXT_VACCIN_DATE)}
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
                      <span className="tabular-nums">Given {formatDate(r.VACCIN_DATE)}</span>
                      {isDueSoon(r.NEXT_VACCIN_DATE) && <DueSoonBadge />}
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
                            <dt className="text-gray-500">Doses</dt>
                            <dd className="tabular-nums text-gray-700">
                              {isMissing(r.DOSES) ? "—" : r.DOSES}
                            </dd>
                          </div>
                        </dl>
                        {hasActions && (
                          <div className="flex gap-2">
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
                        )}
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
            <IconCircleDashedPlus className="mr-1.5 h-4 w-4" /> Add Vaccination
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
        <AddVaccinationSheet
          open={isAddOpen}
          onOpenChange={setIsAddOpen}
          showConfirmation={showConfirmation}
          hid={hid}
        />
      )}
      {isUpdateOpen && (
        <UpdateVaccinationSheet
          open={isUpdateOpen}
          onOpenChange={setIsUpdateOpen}
          showConfirmation={showConfirmation}
          record={selectedRecord}
          hid={hid}
        />
      )}
      <ConfirmationDialog />
    </div>
  );
}