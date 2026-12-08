// import { useEffect, useMemo, useRef } from "react";
// import { Chart, registerables } from "chart.js";
// import {
//   flexRender,
//   getCoreRowModel,
//   useReactTable,
// } from "@tanstack/react-table";
// import {
//   Table, TableBody, TableCell, TableHead,
//   TableHeader, TableRow,
// } from "@/components/ui/table";

// Chart.register(...registerables);

// export function Card({ title, subtitle, wide, accent, className = "", children }) {
//   return (
//     <div
//       className={`min-w-0 rounded-xl border border-border bg-card p-4 shadow-sm ${wide ? "lg:col-span-2" : ""} ${className}`}
//       style={accent ? { borderLeft: `4px solid ${accent}` } : undefined}
//     >
//       {title && <h3 className="text-sm font-semibold">{title}</h3>}
//       {subtitle && <p className="mb-2.5 text-xs text-muted-foreground">{subtitle}</p>}
//       {children}
//     </div>
//   );
// }

// export function ChartCard({ title, subtitle, wide, config }) {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const chart = new Chart(canvasRef.current, config);
//     return () => chart.destroy();
//   }, [config]);

//   return (
//     <Card title={title} subtitle={subtitle} wide={wide}>
//       <div className="relative h-[250px]">
//         <canvas ref={canvasRef} />
//       </div>
//     </Card>
//   );
// }

// // columns[].meta.right = true hole right align
// export function DataTable({ columns, data, totalRow }) {
//   // data-r reference stable na rakhle TanStack Table infinite re-render kore
//   const rows = useMemo(
//     () => (totalRow ? [...data, { ...totalRow, isTotal: true }] : data),
//     [data, totalRow]
//   );

//   const table = useReactTable({
//     data: rows,
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//   });

//   const align = (column) => (column.columnDef.meta?.right ? "text-right" : "text-left");

//   return (
//     <div className="overflow-x-auto">
//       <Table>
//         <TableHeader>
//           {table.getHeaderGroups().map((hg) => (
//             <TableRow key={hg.id}>
//               {hg.headers.map((h) => (
//                 <TableHead
//                   key={h.id}
//                   className={`whitespace-nowrap text-xs uppercase text-muted-foreground ${align(h.column)}`}
//                 >
//                   {flexRender(h.column.columnDef.header, h.getContext())}
//                 </TableHead>
//               ))}
//             </TableRow>
//           ))}
//         </TableHeader>
//         <TableBody>
//           {table.getRowModel().rows.length ? (
//             table.getRowModel().rows.map((row) => (
//               <TableRow key={row.id} className={row.original.isTotal ? "font-bold" : ""}>
//                 {row.getVisibleCells().map((cell) => (
//                   <TableCell
//                     key={cell.id}
//                     className={`whitespace-nowrap py-2 tabular-nums ${align(cell.column)}`}
//                   >
//                     {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             ))
//           ) : (
//             <TableRow>
//               <TableCell colSpan={columns.length} className="h-20 text-center text-xs text-muted-foreground">
//                 No data found
//               </TableCell>
//             </TableRow>
//           )}
//         </TableBody>
//       </Table>
//     </div>
//   );
// }

import { useEffect, useMemo, useRef } from "react";
import { Chart, registerables } from "chart.js";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table, TableBody, TableCell, TableHead,
  TableHeader, TableRow,
} from "@/components/ui/table";

Chart.register(...registerables);

export function Card({ title, subtitle, wide, accent, className = "", children }) {
  return (
    <div
      className={`min-w-0 rounded-xl border border-border bg-card p-4 shadow-sm ${wide ? "lg:col-span-2" : ""} ${className}`}
      style={accent ? { borderLeft: `4px solid ${accent}` } : undefined}
    >
      {title && <h3 className="text-sm font-semibold">{title}</h3>}
      {subtitle && <p className="mb-2.5 text-xs text-muted-foreground">{subtitle}</p>}
      {children}
    </div>
  );
}

export function ChartCard({ title, subtitle, wide, config }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const chart = new Chart(canvasRef.current, config);
    return () => chart.destroy();
  }, [config]);

  return (
    <Card title={title} subtitle={subtitle} wide={wide}>
      <div className="relative h-[250px]">
        <canvas ref={canvasRef} data-title={title} />
      </div>
    </Card>
  );
}

// columns[].meta.right = true hole right align
export function DataTable({ columns, data, totalRow }) {
  // data-r reference stable na rakhle TanStack Table infinite re-render kore
  const rows = useMemo(
    () => (totalRow ? [...data, { ...totalRow, isTotal: true }] : data),
    [data, totalRow]
  );

  const table = useReactTable({
    data: rows,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const align = (column) => (column.columnDef.meta?.right ? "text-right" : "text-left");

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((hg) => (
            <TableRow key={hg.id}>
              {hg.headers.map((h) => (
                <TableHead
                  key={h.id}
                  className={`whitespace-nowrap text-xs uppercase text-muted-foreground ${align(h.column)}`}
                >
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} className={row.original.isTotal ? "font-bold" : ""}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className={`whitespace-nowrap py-2 tabular-nums ${align(cell.column)}`}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-20 text-center text-xs text-muted-foreground">
                No data found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}