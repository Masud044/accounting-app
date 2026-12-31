// // // import {
// // //   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// // // } from "recharts";
// // // import { useMonthlyDebitByAccount } from "./queries";

// // // export default function MonthlyDebitChart({ code = 5150010000 }) {
// // //   const { data: rows = [], isLoading } = useMonthlyDebitByAccount(code);

// // //   const chartData = rows.map((r) => ({
// // //     month: r.MONTH_YEAR,
// // //     debit: Number(r.TOTAL_DEBIT || 0),
// // //   }));

// // //   const accountName = rows[0]?.ACCOUNT_NAME || "";

// // //   return (
// // //     <div className="bg-card rounded-md shadow-sm p-4">
// // //       <p className="text-sm text-slate-500 mb-4">
// // //         {accountName ? `${accountName} — Expense income` : "Expense income"}
// // //       </p>

// // //       {isLoading ? (
// // //         <div className="h-72 flex items-center justify-center text-sm text-slate-400">
// // //           Loading...
// // //         </div>
// // //       ) : chartData.length === 0 ? (
// // //         <div className="h-72 flex items-center justify-center text-sm text-slate-400">
// // //           No data found
// // //         </div>
// // //       ) : (
// // //         <ResponsiveContainer width="100%" height={300}>
// // //           <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
// // //             <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
// // //             <XAxis
// // //               dataKey="month"
// // //               tick={{ fontSize: 12, fill: "#6b7280" }}
// // //               axisLine={{ stroke: "#e5e7eb" }}
// // //               tickLine={false}
// // //             />
// // //             <YAxis
// // //               tick={{ fontSize: 12, fill: "#6b7280" }}
// // //               axisLine={false}
// // //               tickLine={false}
// // //               tickFormatter={(v) => v.toLocaleString()}
// // //             />
// // //             <Tooltip
// // //               formatter={(value) => [Number(value).toLocaleString(), "Total Debit"]}
// // //             />
// // //             <Bar dataKey="debit" fill="#2563eb" maxBarSize={60} radius={[2, 2, 0, 0]} />
// // //           </BarChart>
// // //         </ResponsiveContainer>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // import {
// //   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// // } from "recharts";
// // import { useMonthlyDebitByAccount } from "./queries";

// // const SHADES = [
// //   { key: "shade-1", code: 5150010000 },
// //   { key: "shade-2", code: 5150060000 },
// // ];

// // function ShadeChart({ code }) {
// //   const { data: rows = [], isLoading } = useMonthlyDebitByAccount(code);

// //   const chartData = rows.map((r) => ({
// //     month: r.MONTH_YEAR,
// //     debit: Number(r.TOTAL_DEBIT || 0),
// //   }));

// //   const accountName = rows[0]?.ACCOUNT_NAME || "";

// //   return (
// //     <div className="bg-card rounded-md shadow-sm p-4">
// //       <p className="text-sm text-slate-500 mb-4">
// //         {accountName ? `${accountName} — Expense income` : "Expense income"}
// //       </p>

// //       {isLoading ? (
// //         <div className="h-72 flex items-center justify-center text-sm text-slate-400">
// //           Loading...
// //         </div>
// //       ) : chartData.length === 0 ? (
// //         <div className="h-72 flex items-center justify-center text-sm text-slate-400">
// //           No data found
// //         </div>
// //       ) : (
// //         <ResponsiveContainer width="100%" height={300}>
// //           <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
// //             <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
// //             <XAxis
// //               dataKey="month"
// //               tick={{ fontSize: 12, fill: "#6b7280" }}
// //               axisLine={{ stroke: "#e5e7eb" }}
// //               tickLine={false}
// //             />
// //             <YAxis
// //               tick={{ fontSize: 12, fill: "#6b7280" }}
// //               axisLine={false}
// //               tickLine={false}
// //               tickFormatter={(v) => v.toLocaleString()}
// //             />
// //             <Tooltip
// //               formatter={(value) => [Number(value).toLocaleString(), "Total Debit"]}
// //             />
// //             <Bar dataKey="debit" fill="#2563eb" maxBarSize={60} radius={[2, 2, 0, 0]} />
// //           </BarChart>
// //         </ResponsiveContainer>
// //       )}
// //     </div>
// //   );
// // }

// // export default function MonthlyDebitChart() {
// //   return (
// //     <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
// //       {SHADES.map((s) => (
// //         <ShadeChart key={s.key} code={s.code} />
// //       ))}
// //     </div>
// //   );
// // }

// import {
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// } from "recharts";
// import { useMonthlyDebitByAccount } from "./queries";
// import { useGlobalFilter, buildDateParams } from "../global-filter-date/global-filter-date";

// const SHADES = [
//   { key: "shade-1", code: 5150010000 },
//   { key: "shade-2", code: 5150060000 },
// ];

// function ShadeChart({ code }) {
//   const { filters } = useGlobalFilter();
//   // global filter er month/year/date params hook e pass hocche
//   const { data: rows = [], isLoading } = useMonthlyDebitByAccount(code, buildDateParams(filters));

//   const chartData = rows.map((r) => ({
//     month: r.MONTH_YEAR,
//     debit: Number(r.TOTAL_DEBIT || 0),
//   }));

//   const accountName = rows[0]?.ACCOUNT_NAME || "";

//   return (
//     <div className="bg-card rounded-md shadow-sm p-4">
//       <p className="text-sm text-slate-500 mb-4">
//         {accountName ? `${accountName} — Expense income` : "Expense income"}
//       </p>

//       {isLoading ? (
//         <div className="h-72 flex items-center justify-center text-sm text-slate-400">
//           Loading...
//         </div>
//       ) : chartData.length === 0 ? (
//         <div className="h-72 flex items-center justify-center text-sm text-slate-400">
//           No data found
//         </div>
//       ) : (
//         <ResponsiveContainer width="100%" height={300}>
//           <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
//             <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
//             <XAxis
//               dataKey="month"
//               tick={{ fontSize: 12, fill: "#6b7280" }}
//               axisLine={{ stroke: "#e5e7eb" }}
//               tickLine={false}
//             />
//             <YAxis
//               tick={{ fontSize: 12, fill: "#6b7280" }}
//               axisLine={false}
//               tickLine={false}
//               tickFormatter={(v) => v.toLocaleString()}
//             />
//             <Tooltip
//               formatter={(value) => [Number(value).toLocaleString(), "Total Debit"]}
//             />
//             <Bar dataKey="debit" fill="#2563eb" maxBarSize={60} radius={[2, 2, 0, 0]} />
//           </BarChart>
//         </ResponsiveContainer>
//       )}
//     </div>
//   );
// }

// export default function MonthlyDebitChart() {
//   return (
//     <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//       {SHADES.map((s) => (
//         <ShadeChart key={s.key} code={s.code} />
//       ))}
//     </div>
//   );
// }

import {
  BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { useMonthlyDebitByAccount } from "./queries";
import { useGlobalFilter, buildDateParams } from "../global-filter-date/global-filter-date";

const SHADES = [
  { key: "shade-1", code: 5150010000 },
  { key: "shade-2", code: 5150060000 },
];

const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function ShadeChart({ code }) {
  const { filters } = useGlobalFilter();
  const p = buildDateParams(filters);
  const year = Number(p.year ?? p.date?.slice(0, 4)) || new Date().getFullYear();
  const month = Number(p.month ?? p.date?.slice(5, 7)) || null;

  const { data: rows = [], isLoading, error } = useMonthlyDebitByAccount(code, year);

  const chartData = rows.map((r) => ({
    month: MONTH_NAMES[Number(r.MONTH_YEAR.slice(5, 7)) - 1],
    debit: Number(r.TOTAL_DEBIT || 0),
  }));

  const accountName = rows[0]?.ACCOUNT_NAME || "";
  const message = isLoading
    ? "Loading..."
    : error
    ? error.message
    : chartData.length === 0
    ? "No data found"
    : "";

  return (
    <div className="bg-card rounded-md shadow-sm p-4">
      <p className="text-sm text-slate-500 mb-4">
        {accountName ? `${accountName} — Expense income` : "Expense income"} ({year})
      </p>

      {message ? (
        <div className="h-72 flex items-center justify-center text-sm text-slate-400">
          {message}
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
            <XAxis
              dataKey="month"
              interval={0}
              tick={{ fontSize: 12, fill: "#6b7280" }}
              axisLine={{ stroke: "#e5e7eb" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#6b7280" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => v.toLocaleString()}
            />
            <Tooltip formatter={(value) => [Number(value).toLocaleString(), "Total Debit"]} />
            <Bar dataKey="debit" maxBarSize={60} radius={[2, 2, 0, 0]}>
              {chartData.map((d, i) => (
                <Cell key={d.month} fill={!month || month === i + 1 ? "#2563eb" : "#93c5fd"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default function MonthlyDebitChart() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {SHADES.map((s) => (
        <ShadeChart key={s.key} code={s.code} />
      ))}
    </div>
  );
}