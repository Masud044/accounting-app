// import { useMemo, useState } from "react";
// import { Card, ChartCard, DataTable } from "./components";
// import { useSalesDashboard } from "./queries";

// // HTML file-er same color
// const BLUE = "#2563eb";
// const AMBER = "#f59e0b";
// const TEAL = "#0d9488";
// const PURPLE = "#7c3aed";
// const SHED_COLORS = [BLUE, PURPLE, TEAL, AMBER];
// const GRID = "rgba(128,128,128,0.15)";
// const BANDS = ["<7", "7-8", "8-9", "9-10", "10-11", "11+"];

// const num = (v) => Number(v || 0);
// const f = (v) => Math.round(num(v)).toLocaleString("en-US");
// const f2 = (v) =>
//   num(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// const tk = (v) => `৳ ${f(v)}`;
// const pct = (sold, produced) => (num(produced) ? (num(sold) / num(produced)) * 100 : 0);
// const sumBy = (rows, key) => rows.reduce((t, r) => t + num(r[key]), 0);

// // "2026-07" -> "Jul 2026"  |  "2026-07-05" -> "5 Jul"
// const MN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// const monthName = (m) => MN[Number(m.slice(5, 7)) - 1];
// const monthLabel = (m) => `${monthName(m)} ${m.slice(0, 4)}`;
// const dayLabel = (d) => `${Number(d.slice(8))} ${monthName(d)}`;

// const monthRange = (m) => {
//   if (m === "all") return { fromDate: null, toDate: null };
//   const [y, mm] = m.split("-").map(Number);
//   return { fromDate: `${m}-01`, toDate: `${m}-${new Date(y, mm, 0).getDate()}` };
// };

// function Pill({ value }) {
//   const low = value < 98.5;
//   return (
//     <span
//       className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
//         low ? "bg-rose-500/15 text-rose-600" : "bg-emerald-500/15 text-emerald-600"
//       }`}
//     >
//       {value.toFixed(1)}%
//     </span>
//   );
// }

// // ── Chart config helpers ──────────────────────────────────────────────
// const yAxis = { beginAtZero: true, grid: { color: GRID }, ticks: { callback: (v) => f(v) } };
// const baseScales = { x: { grid: { display: false } }, y: yAxis };

// const chartOptions = ({ legend = true, scales = baseScales, ...rest } = {}) => ({
//   responsive: true,
//   maintainAspectRatio: false,
//   scales,
//   plugins: {
//     legend: { display: legend, position: "bottom" },
//     datalabels: { display: false },
//   },
//   ...rest,
// });

// const bar = (label, data, color) => ({ label, data, backgroundColor: color, borderRadius: 4 });
// const line = (label, data, color) => ({
//   label,
//   data,
//   borderColor: color,
//   backgroundColor: color,
//   tension: 0.3,
//   pointRadius: 2,
//   spanGaps: true,
// });

// function buildCharts(data, shed, sheds) {
//   const { monthly, shed_wise, shed_monthly, daily, price_bands } = data;
//   const shedName = (s) => `Shed ${s}`;
//   const shedColor = (i) => SHED_COLORS[i % SHED_COLORS.length];
//   const byShed = (r) => shed === "all" || String(r.SHED_ID) === shed;

//   const months = [...new Set(shed_monthly.map((r) => r.MONTH))].sort();
//   const monthCell = (m, s) => shed_monthly.find((r) => r.MONTH === m && r.SHED_ID === s);
//   const monthRow = (m) => monthly.find((r) => r.MONTH === m);
//   const shedRow = (s) => shed_wise.find((r) => r.SHED_ID === s);

//   const days = [...new Set(daily.map((r) => r.SALE_DATE))].sort();
//   const myDays = [...new Set(daily.filter(byShed).map((r) => r.SALE_DATE))].sort();
//   const dayRevenue = (d) => sumBy(daily.filter((r) => byShed(r) && r.SALE_DATE === d), "REVENUE");
//   const dayShed = (d, s) =>
//     daily.find((r) => r.SALE_DATE === d && r.SHED_ID === s)?.REVENUE ?? null;
//   const dayAxis = { x: { grid: { display: false }, ticks: { maxTicksLimit: 10 } }, y: yAxis };

//   const shedRevenue = sheds.map((s) => num(shedRow(s)?.REVENUE));

//   return {
//     shedMonthlyRevenue: {
//       type: "bar",
//       data: {
//         labels: months.map(monthName),
//         datasets: sheds.map((s, i) =>
//           bar(shedName(s), months.map((m) => num(monthCell(m, s)?.REVENUE)), shedColor(i))
//         ),
//       },
//       options: chartOptions(),
//     },
//     shedSellThrough: {
//       type: "line",
//       data: {
//         labels: months.map(monthName),
//         datasets: sheds.map((s, i) =>
//           line(shedName(s), months.map((m) => monthCell(m, s)?.SELL_THROUGH_PCT ?? null), shedColor(i))
//         ),
//       },
//       options: chartOptions({
//         scales: {
//           x: { grid: { display: false } },
//           y: { grid: { color: GRID }, ticks: { callback: (v) => `${v}%` } },
//         },
//       }),
//     },
//     shedDaily: {
//       type: "line",
//       data: {
//         labels: days.map(dayLabel),
//         datasets: sheds.map((s, i) =>
//           line(shedName(s), days.map((d) => dayShed(d, s)), shedColor(i))
//         ),
//       },
//       options: chartOptions({ scales: dayAxis }),
//     },
//     shedPriceBand: {
//       type: "bar",
//       data: {
//         labels: BANDS,
//         datasets: sheds.map((s, i) =>
//           bar(
//             shedName(s),
//             BANDS.map((b) =>
//               num(price_bands.find((r) => r.PRICE_BAND === b && r.SHED_ID === s)?.REVENUE)
//             ),
//             shedColor(i)
//           )
//         ),
//       },
//       options: chartOptions(),
//     },
//     shedProduction: {
//       type: "bar",
//       data: {
//         labels: sheds.map(shedName),
//         datasets: [
//           bar("Produced", sheds.map((s) => num(shedRow(s)?.PRODUCED)), AMBER),
//           bar("Sold", sheds.map((s) => num(shedRow(s)?.UNITS_SOLD)), TEAL),
//         ],
//       },
//       options: chartOptions(),
//     },
//     dailyRevenue: {
//       type: "line",
//       data: {
//         labels: myDays.map(dayLabel),
//         datasets: [
//           {
//             ...line("Revenue", myDays.map(dayRevenue), BLUE),
//             backgroundColor: `${BLUE}26`,
//             fill: true,
//           },
//         ],
//       },
//       options: chartOptions({ legend: false, scales: dayAxis }),
//     },
//     monthlyRevenuePrice: {
//       type: "bar",
//       data: {
//         labels: months.map(monthName),
//         datasets: [
//           { ...bar("Revenue", months.map((m) => num(monthRow(m)?.REVENUE)), BLUE), order: 2 },
//           {
//             ...line("Avg price", months.map((m) => monthRow(m)?.AVG_PRICE ?? null), AMBER),
//             type: "line",
//             yAxisID: "y1",
//             order: 1,
//           },
//         ],
//       },
//       options: chartOptions({
//         scales: {
//           ...baseScales,
//           y1: { position: "right", min: 0, grid: { display: false } },
//         },
//       }),
//     },
//     productionVsSold: {
//       type: "bar",
//       data: {
//         labels: months.map(monthName),
//         datasets: [
//           bar("Produced", months.map((m) => num(monthRow(m)?.PRODUCED)), PURPLE),
//           bar("Sold", months.map((m) => num(monthRow(m)?.SOLD)), TEAL),
//         ],
//       },
//       options: chartOptions(),
//     },
//     revenueByShed: {
//       type: "doughnut",
//       data: {
//         labels: sheds.map(shedName),
//         datasets: [
//           {
//             data: shedRevenue,
//             backgroundColor: sheds.map((_, i) => shedColor(i)),
//             borderWidth: 0,
//           },
//         ],
//       },
//       options: chartOptions({ scales: {}, cutout: "62%" }),
//     },
//     priceBand: {
//       type: "bar",
//       data: {
//         labels: BANDS,
//         datasets: [
//           bar(
//             "Revenue",
//             BANDS.map((b) =>
//               sumBy(price_bands.filter((r) => byShed(r) && r.PRICE_BAND === b), "REVENUE")
//             ),
//             TEAL
//           ),
//         ],
//       },
//       options: chartOptions({ legend: false }),
//     },
//   };
// }

// // ── Table columns ─────────────────────────────────────────────────────
// const col = (accessorKey, header, format = (v) => v, right = true) => ({
//   accessorKey,
//   header,
//   meta: { right },
//   cell: ({ getValue, row }) => format(getValue(), row.original),
// });

// const monthlyColumns = [
//   col("MONTH", "Month", (v) => (v ? monthLabel(v) : "Total"), false),
//   col("DAYS", "Days", f),
//   col("PRODUCED", "Produced", f),
//   col("SOLD", "Sold", f),
//   col("SELL_THROUGH_PCT", "Sell-through", (v) => <Pill value={num(v)} />),
//   col("REVENUE", "Revenue", tk),
//   col("AVG_PRICE", "Avg price", f2),
// ];

// // const invoiceColumns = [
// //   col("INVOICE_ID", "Invoice", undefined, false),
// //   col("INVOICE_DATE", "Date"),
// //   col("CUSTOMER_ID", "Customer"),
// //   col("TOT_QTY", "Qty", f),
// //   col("TOT_AMT", "Amount", tk),
// // ];

// // const customerColumns = [
// //   col("CUSTOMER_ID", "Customer", undefined, false),
// //   col("INVOICES", "Invoices", f),
// //   col("UNITS", "Units", f),
// //   col("REVENUE", "Revenue", tk),
// // ];

// const shedSummaryColumns = (sheds) => [
//   col("MONTH", "Month", monthLabel, false),
//   ...sheds.flatMap((s) => [
//     col(`REV_${s}`, `Shed ${s} revenue`, (v) => (v == null ? "–" : tk(v))),
//     col(`SOLD_${s}`, `Shed ${s} sold`, (v) => (v == null ? "–" : f(v))),
//     col(`ST_${s}`, `Shed ${s} sell-through`, (v) => (v == null ? "–" : <Pill value={num(v)} />)),
//   ]),
// ];

// // ── Page ──────────────────────────────────────────────────────────────
// export default function SalesDashboard() {
//   const [shed, setShed] = useState("all");
//   const [month, setMonth] = useState("all");

//   const { data, isLoading, isError, error, isFetching, refetch } = useSalesDashboard({
//     ...monthRange(month),
//     shedId: shed,
//   });

//   const sheds = useMemo(
//     () => [...new Set((data?.shed_monthly ?? []).map((r) => r.SHED_ID))].sort((a, b) => a - b),
//     [data]
//   );
//   const months = useMemo(
//     () => [...new Set((data?.shed_monthly ?? []).map((r) => r.MONTH))].sort(),
//     [data]
//   );
//   const charts = useMemo(() => data && buildCharts(data, shed, sheds), [data, shed, sheds]);

//   const shedSummary = useMemo(
//     () =>
//       months.map((m) => {
//         const row = { MONTH: m };
//         data.shed_monthly
//           .filter((r) => r.MONTH === m)
//           .forEach((r) => {
//             row[`REV_${r.SHED_ID}`] = r.REVENUE;
//             row[`SOLD_${r.SHED_ID}`] = r.UNITS_SOLD;
//             row[`ST_${r.SHED_ID}`] = pct(r.UNITS_SOLD, r.PRODUCED);
//           });
//         return row;
//       }),
//     [data, months]
//   );

//   if (isLoading) {
//     return <p className="p-10 text-center text-sm text-muted-foreground">Loading dashboard...</p>;
//   }

//   if (isError && !data) {
//     return (
//       <div className="p-10 text-center text-sm text-rose-600">
//         <p>{error?.message || "Failed to load dashboard."}</p>
//         <button onClick={() => refetch()} className="mt-3 rounded-md border px-3 py-1.5 text-foreground">
//           Retry
//         </button>
//       </div>
//     );
//   }

//   const s = data.summary;
//   const period = month === "all" ? "All months" : monthLabel(month);

//   const kpis = [
//     ["Revenue", tk(s.REVENUE), "total invoiced", BLUE],
//     ["Units sold", f(s.UNITS_SOLD), `${f(s.PRODUCED)} produced`, AMBER],
//     ["Avg price / unit", `৳ ${f2(s.AVG_PRICE)}`, "weighted by units", TEAL],
//     ["Sell-through", `${num(s.SELL_THROUGH_PCT).toFixed(1)}%`, `${f(s.UNITS_NOT_SOLD)} units not sold`, PURPLE],
//     ["Avg daily revenue", tk(s.AVG_DAILY_REVENUE), `${s.TRADING_DAYS} trading days`, BLUE],
//   ];

//   return (
//     <div className="space-y-3 p-4">
//       {/* Header + filters */}
//       <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#14213d] px-4 py-4 text-white">
//         <div>
//           <h1 className="text-xl font-bold">Sales Dashboard</h1>
//           <p className="mt-0.5 text-xs text-[#aab6d0]">
//             {data.meta.MIN_DATE} to {data.meta.MAX_DATE} · {f(data.meta.RECORDS)} sales records
//             {isFetching && " · updating..."}
//           </p>
//           {isError && <p className="text-xs text-rose-300">{error?.message}</p>}
//         </div>

//         <div className="flex flex-wrap items-center gap-2.5">
//           <div className="flex rounded-lg bg-white/10 p-[3px]">
//             {["all", ...sheds.map(String)].map((v) => (
//               <button
//                 key={v}
//                 type="button"
//                 onClick={() => setShed(v)}
//                 className={`cursor-pointer rounded-md px-3 py-1.5 text-sm ${
//                   shed === v ? "bg-white font-semibold text-[#14213d]" : "text-[#cdd6ea]"
//                 }`}
//               >
//                 {v === "all" ? "All sheds" : `Shed ${v}`}
//               </button>
//             ))}
//           </div>
//           <select
//             aria-label="Month"
//             value={month}
//             onChange={(e) => setMonth(e.target.value)}
//             className="cursor-pointer rounded-lg bg-white/10 px-2.5 py-2 text-sm text-white [&>option]:text-black"
//           >
//             <option value="all">All months</option>
//             {months.map((m) => (
//               <option key={m} value={m}>{monthLabel(m)}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* KPI cards */}
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
//         {kpis.map(([label, value, sub, color]) => (
//           <Card key={label} accent={color}>
//             <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
//             <p className="my-0.5 text-2xl font-bold">{value}</p>
//             <p className="text-xs text-muted-foreground">{sub}</p>
//           </Card>
//         ))}
//       </div>

//       {/* Shed-wise comparison */}
//       <div className="pt-3">
//         <h2 className="text-base font-semibold">Shed-wise comparison</h2>
//         <p className="text-xs text-muted-foreground">Sheds side by side. Follows the month filter.</p>
//       </div>

//       <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
//         {sheds.map((id, i) => {
//           const r = data.shed_wise.find((x) => x.SHED_ID === id) ?? {};
//           return (
//             <Card
//               key={id}
//               accent={SHED_COLORS[i % SHED_COLORS.length]}
//               title={`Shed ${id}`}
//               subtitle={`${num(r.REVENUE_SHARE_PCT).toFixed(1)}% of revenue · ${num(r.TRADING_DAYS)} trading days`}
//             >
//               <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
//                 {[
//                   ["Revenue", tk(r.REVENUE)],
//                   ["Units sold", f(r.UNITS_SOLD)],
//                   ["Avg price", f2(r.AVG_PRICE)],
//                   ["Sell-through", `${num(r.SELL_THROUGH_PCT).toFixed(1)}%`],
//                 ].map(([label, value]) => (
//                   <div key={label}>
//                     <p className="text-xs uppercase text-muted-foreground">{label}</p>
//                     <p className="text-xl font-bold">{value}</p>
//                   </div>
//                 ))}
//               </div>
//             </Card>
//           );
//         })}

//         <ChartCard title="Monthly revenue by shed" subtitle="All months" config={charts.shedMonthlyRevenue} />
//         <ChartCard title="Sell-through by shed" subtitle="Units sold ÷ produced, by month" config={charts.shedSellThrough} />
//         <ChartCard wide title="Daily revenue by shed" subtitle="Selected month(s)" config={charts.shedDaily} />
//         <ChartCard title="Revenue by price band and shed" subtitle="Price per unit" config={charts.shedPriceBand} />
//         <ChartCard title="Units produced vs. sold by shed" subtitle="Selected month(s)" config={charts.shedProduction} />
//         <Card wide title="Shed-wise monthly summary" subtitle="Revenue, units sold and sell-through by shed">
//           <DataTable columns={shedSummaryColumns(sheds)} data={shedSummary} />
//         </Card>
//       </div>

//       {/* Overview */}
//       <h2 className="pt-3 text-base font-semibold">Overview (follows the shed filter above)</h2>

//       <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
//         <ChartCard
//           wide
//           title="Daily revenue"
//           subtitle={`${period} · ${shed === "all" ? "all sheds" : `Shed ${shed}`}`}
//           config={charts.dailyRevenue}
//         />
//         <ChartCard title="Monthly revenue and average price" subtitle="Follows the shed filter" config={charts.monthlyRevenuePrice} />
//         <ChartCard title="Production vs. units sold" subtitle="Follows the shed filter" config={charts.productionVsSold} />
//         <ChartCard title="Revenue by shed" subtitle="Follows the month filter" config={charts.revenueByShed} />
//         <ChartCard title="Revenue by price band" subtitle="Price per unit" config={charts.priceBand} />
//         <Card wide title="Monthly summary" subtitle="Follows the shed filter">
//           <DataTable columns={monthlyColumns} data={data.monthly} totalRow={data.monthly_total} />
//         </Card>
//         {/* <Card title="Top 8 invoices" subtitle="Follows both filters">
//           <DataTable columns={invoiceColumns} data={data.top_invoices} />
//         </Card>
//         <Card title="Revenue by customer" subtitle="Follows both filters">
//           <div className="max-h-[360px] overflow-y-auto">
//             <DataTable columns={customerColumns} data={data.customer_revenue} />
//           </div>
//         </Card> */}
//       </div>

//       {/* <p className="text-xs text-muted-foreground">
//         Revenue = units sold × price. Sell-through = units sold ÷ units produced.
//       </p> */}
//     </div>
//   );
// }

import { useMemo, useRef, useState } from "react";
import { FileSpreadsheet, FileText } from "lucide-react";
import { Card, ChartCard, DataTable } from "./components";
import { exportExcel, exportPDF } from "./export";
import { useSalesDashboard } from "./queries";

// HTML file-er same color
const BLUE = "#2563eb";
const AMBER = "#f59e0b";
const TEAL = "#0d9488";
const PURPLE = "#7c3aed";
const SHED_COLORS = [BLUE, PURPLE, TEAL, AMBER];
const GRID = "rgba(128,128,128,0.15)";
const BANDS = ["<7", "7-8", "8-9", "9-10", "10-11", "11+"];
const FILTER_YEAR = 2026;

const num = (v) => Number(v || 0);
const f = (v) => Math.round(num(v)).toLocaleString("en-US");
const f2 = (v) =>
  num(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const tk = (v) => `৳ ${f(v)}`;
const pct = (sold, produced) => (num(produced) ? (num(sold) / num(produced)) * 100 : 0);
const sumBy = (rows, key) => rows.reduce((t, r) => t + num(r[key]), 0);

// "2026-07" -> "Jul 2026"  |  "2026-07-05" -> "5 Jul"
const MN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthName = (m) => MN[Number(m.slice(5, 7)) - 1];
const monthLabel = (m) => `${monthName(m)} ${m.slice(0, 4)}`;
const dayLabel = (d) => `${Number(d.slice(8))} ${monthName(d)}`;

// Month filter: January theke December
const MONTH_OPTIONS = MN.map((_, i) => `${FILTER_YEAR}-${String(i + 1).padStart(2, "0")}`);

const monthRange = (m) => {
  if (m === "all") return { fromDate: null, toDate: null };
  const [y, mm] = m.split("-").map(Number);
  return { fromDate: `${m}-01`, toDate: `${m}-${new Date(y, mm, 0).getDate()}` };
};

function Pill({ value }) {
  const low = value < 98.5;
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
        low ? "bg-rose-500/15 text-rose-600" : "bg-emerald-500/15 text-emerald-600"
      }`}
    >
      {value.toFixed(1)}%
    </span>
  );
}

// ── Chart config helpers ──────────────────────────────────────────────
const yAxis = { beginAtZero: true, grid: { color: GRID }, ticks: { callback: (v) => f(v) } };
const baseScales = { x: { grid: { display: false } }, y: yAxis };

const chartOptions = ({ legend = true, scales = baseScales, ...rest } = {}) => ({
  responsive: true,
  maintainAspectRatio: false,
  scales,
  plugins: {
    legend: { display: legend, position: "bottom" },
    datalabels: { display: false },
  },
  ...rest,
});

const bar = (label, data, color) => ({ label, data, backgroundColor: color, borderRadius: 4 });
const line = (label, data, color) => ({
  label,
  data,
  borderColor: color,
  backgroundColor: color,
  tension: 0.3,
  pointRadius: 2,
  spanGaps: true,
});

function buildCharts(data, shed, sheds) {
  const { monthly, shed_wise, shed_monthly, daily, price_bands } = data;
  const shedName = (s) => `Shed ${s}`;
  const shedColor = (i) => SHED_COLORS[i % SHED_COLORS.length];
  const byShed = (r) => shed === "all" || String(r.SHED_ID) === shed;

  const months = [...new Set(shed_monthly.map((r) => r.MONTH))].sort();
  const monthCell = (m, s) => shed_monthly.find((r) => r.MONTH === m && r.SHED_ID === s);
  const monthRow = (m) => monthly.find((r) => r.MONTH === m);
  const shedRow = (s) => shed_wise.find((r) => r.SHED_ID === s);

  const days = [...new Set(daily.map((r) => r.SALE_DATE))].sort();
  const myDays = [...new Set(daily.filter(byShed).map((r) => r.SALE_DATE))].sort();
  const dayRevenue = (d) => sumBy(daily.filter((r) => byShed(r) && r.SALE_DATE === d), "REVENUE");
  const dayShed = (d, s) =>
    daily.find((r) => r.SALE_DATE === d && r.SHED_ID === s)?.REVENUE ?? null;
  const dayAxis = { x: { grid: { display: false }, ticks: { maxTicksLimit: 10 } }, y: yAxis };

  const shedRevenue = sheds.map((s) => num(shedRow(s)?.REVENUE));

  return {
    shedMonthlyRevenue: {
      type: "bar",
      data: {
        labels: months.map(monthName),
        datasets: sheds.map((s, i) =>
          bar(shedName(s), months.map((m) => num(monthCell(m, s)?.REVENUE)), shedColor(i))
        ),
      },
      options: chartOptions(),
    },
    shedSellThrough: {
      type: "line",
      data: {
        labels: months.map(monthName),
        datasets: sheds.map((s, i) =>
          line(shedName(s), months.map((m) => monthCell(m, s)?.SELL_THROUGH_PCT ?? null), shedColor(i))
        ),
      },
      options: chartOptions({
        scales: {
          x: { grid: { display: false } },
          y: { grid: { color: GRID }, ticks: { callback: (v) => `${v}%` } },
        },
      }),
    },
    shedDaily: {
      type: "line",
      data: {
        labels: days.map(dayLabel),
        datasets: sheds.map((s, i) =>
          line(shedName(s), days.map((d) => dayShed(d, s)), shedColor(i))
        ),
      },
      options: chartOptions({ scales: dayAxis }),
    },
    shedPriceBand: {
      type: "bar",
      data: {
        labels: BANDS,
        datasets: sheds.map((s, i) =>
          bar(
            shedName(s),
            BANDS.map((b) =>
              num(price_bands.find((r) => r.PRICE_BAND === b && r.SHED_ID === s)?.REVENUE)
            ),
            shedColor(i)
          )
        ),
      },
      options: chartOptions(),
    },
    shedProduction: {
      type: "bar",
      data: {
        labels: sheds.map(shedName),
        datasets: [
          bar("Produced", sheds.map((s) => num(shedRow(s)?.PRODUCED)), AMBER),
          bar("Sold", sheds.map((s) => num(shedRow(s)?.UNITS_SOLD)), TEAL),
        ],
      },
      options: chartOptions(),
    },
    dailyRevenue: {
      type: "line",
      data: {
        labels: myDays.map(dayLabel),
        datasets: [
          {
            ...line("Revenue", myDays.map(dayRevenue), BLUE),
            backgroundColor: `${BLUE}26`,
            fill: true,
          },
        ],
      },
      options: chartOptions({ legend: false, scales: dayAxis }),
    },
    monthlyRevenuePrice: {
      type: "bar",
      data: {
        labels: months.map(monthName),
        datasets: [
          { ...bar("Revenue", months.map((m) => num(monthRow(m)?.REVENUE)), BLUE), order: 2 },
          {
            ...line("Avg price", months.map((m) => monthRow(m)?.AVG_PRICE ?? null), AMBER),
            type: "line",
            yAxisID: "y1",
            order: 1,
          },
        ],
      },
      options: chartOptions({
        scales: {
          ...baseScales,
          y1: { position: "right", min: 0, grid: { display: false } },
        },
      }),
    },
    productionVsSold: {
      type: "bar",
      data: {
        labels: months.map(monthName),
        datasets: [
          bar("Produced", months.map((m) => num(monthRow(m)?.PRODUCED)), PURPLE),
          bar("Sold", months.map((m) => num(monthRow(m)?.SOLD)), TEAL),
        ],
      },
      options: chartOptions(),
    },
    revenueByShed: {
      type: "doughnut",
      data: {
        labels: sheds.map(shedName),
        datasets: [
          {
            data: shedRevenue,
            backgroundColor: sheds.map((_, i) => shedColor(i)),
            borderWidth: 0,
          },
        ],
      },
      options: chartOptions({ scales: {}, cutout: "62%" }),
    },
    priceBand: {
      type: "bar",
      data: {
        labels: BANDS,
        datasets: [
          bar(
            "Revenue",
            BANDS.map((b) =>
              sumBy(price_bands.filter((r) => byShed(r) && r.PRICE_BAND === b), "REVENUE")
            ),
            TEAL
          ),
        ],
      },
      options: chartOptions({ legend: false }),
    },
  };
}

// ── Table columns ─────────────────────────────────────────────────────
const col = (accessorKey, header, format = (v) => v, right = true) => ({
  accessorKey,
  header,
  meta: { right },
  cell: ({ getValue, row }) => format(getValue(), row.original),
});

const monthlyColumns = [
  col("MONTH", "Month", (v) => (v ? monthLabel(v) : "Total"), false),
  col("DAYS", "Days", f),
  col("PRODUCED", "Produced", f),
  col("SOLD", "Sold", f),
  col("SELL_THROUGH_PCT", "Sell-through", (v) => <Pill value={num(v)} />),
  col("REVENUE", "Revenue", tk),
  col("AVG_PRICE", "Avg price", f2),
];

// const invoiceColumns = [
//   col("INVOICE_ID", "Invoice", undefined, false),
//   col("INVOICE_DATE", "Date"),
//   col("CUSTOMER_ID", "Customer"),
//   col("TOT_QTY", "Qty", f),
//   col("TOT_AMT", "Amount", tk),
// ];

// const customerColumns = [
//   col("CUSTOMER_ID", "Customer", undefined, false),
//   col("INVOICES", "Invoices", f),
//   col("UNITS", "Units", f),
//   col("REVENUE", "Revenue", tk),
// ];

const shedSummaryColumns = (sheds) => [
  col("MONTH", "Month", monthLabel, false),
  ...sheds.flatMap((s) => [
    col(`REV_${s}`, `Shed ${s} revenue`, (v) => (v == null ? "–" : tk(v))),
    col(`SOLD_${s}`, `Shed ${s} sold`, (v) => (v == null ? "–" : f(v))),
    col(`ST_${s}`, `Shed ${s} sell-through`, (v) => (v == null ? "–" : <Pill value={num(v)} />)),
  ]),
];

// ── Page ──────────────────────────────────────────────────────────────
export default function SalesDashboard() {
  const [shed, setShed] = useState("all");
  const [month, setMonth] = useState("all");
  const pageRef = useRef(null);

  const { data, isLoading, isError, error, isFetching, refetch } = useSalesDashboard({
    ...monthRange(month),
    shedId: shed,
  });

  const sheds = useMemo(
    () => [...new Set((data?.shed_monthly ?? []).map((r) => r.SHED_ID))].sort((a, b) => a - b),
    [data]
  );
  const months = useMemo(
    () => [...new Set((data?.shed_monthly ?? []).map((r) => r.MONTH))].sort(),
    [data]
  );
  const charts = useMemo(() => data && buildCharts(data, shed, sheds), [data, shed, sheds]);

  const shedSummary = useMemo(
    () =>
      months.map((m) => {
        const row = { MONTH: m };
        data.shed_monthly
          .filter((r) => r.MONTH === m)
          .forEach((r) => {
            row[`REV_${r.SHED_ID}`] = r.REVENUE;
            row[`SOLD_${r.SHED_ID}`] = r.UNITS_SOLD;
            row[`ST_${r.SHED_ID}`] = pct(r.UNITS_SOLD, r.PRODUCED);
          });
        return row;
      }),
    [data, months]
  );

  if (isLoading) {
    return <p className="p-10 text-center text-sm text-muted-foreground">Loading dashboard...</p>;
  }

  if (isError && !data) {
    return (
      <div className="p-10 text-center text-sm text-rose-600">
        <p>{error?.message || "Failed to load dashboard."}</p>
        <button onClick={() => refetch()} className="mt-3 rounded-md border px-3 py-1.5 text-foreground">
          Retry
        </button>
      </div>
    );
  }

  const s = data.summary;
  const period = month === "all" ? "All months" : monthLabel(month);

  const kpis = [
    ["Revenue", tk(s.REVENUE), "total invoiced", BLUE],
    ["Units sold", f(s.UNITS_SOLD), `${f(s.PRODUCED)} produced`, AMBER],
    ["Avg price / unit", `৳ ${f2(s.AVG_PRICE)}`, "weighted by units", TEAL],
    ["Sell-through", `${num(s.SELL_THROUGH_PCT).toFixed(1)}%`, `${f(s.UNITS_NOT_SOLD)} units not sold`, PURPLE],
    ["Avg daily revenue", tk(s.AVG_DAILY_REVENUE), `${s.TRADING_DAYS} trading days`, BLUE],
  ];

  const shedLabel = shed === "all" ? "All sheds" : `Shed ${shed}`;
  const exportArgs = () => ({
    data,
    period,
    shedLabel,
    fileName: `Sales_Performance_${month === "all" ? "All_Months" : month}_${shedLabel.replace(" ", "_")}`,
    container: pageRef.current,
  });
//   const exportClass =
//     "inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm text-white hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50";

const exportClass =
  "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50";
  return (
    <div ref={pageRef} className="space-y-3 p-4">
      {/* Header + filters */}
      {/* <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl  px-4 py-4 text-black bg-[#f1f5f9]">
        <div>
          <h1 className="text-xl font-bold">Sales Dashboard</h1>
          <p className="mt-0.5 text-xs text-[#aab6d0]">
            {data.meta.MIN_DATE} to {data.meta.MAX_DATE} · {f(data.meta.RECORDS)} sales records
            {isFetching && " · updating..."}
          </p>
          {isError && <p className="text-xs text-rose-300">{error?.message}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex rounded-lg bg-white/10 p-[3px]">
            {["all", ...sheds.map(String)].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setShed(v)}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-sm ${
                  shed === v ? "bg-white font-semibold text-[#14213d]" : "text-[#cdd6ea]"
                }`}
              >
                {v === "all" ? "All sheds" : `Shed ${v}`}
              </button>
            ))}
          </div>
          <select
            aria-label="Month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="cursor-pointer rounded-lg bg-white/10 px-2.5 py-2 text-sm text-white [&>option]:text-black"
          >
            <option value="all">All months</option>
            {MONTH_OPTIONS.map((m) => (
              <option key={m} value={m}>{monthLabel(m)}</option>
            ))}
          </select>
          <button type="button" disabled={isFetching} onClick={() => exportPDF(exportArgs())} className={exportClass}>
            <FileText className="h-4 w-4" /> PDF
          </button>
          <button type="button" disabled={isFetching} onClick={() => exportExcel(exportArgs())} className={exportClass}>
            <FileSpreadsheet className="h-4 w-4" /> Excel
          </button>
        </div>
      </div> */}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
  <div>
    <h1 className="text-xl font-bold text-slate-900">Sales Dashboard</h1>
    <p className="mt-0.5 text-xs text-slate-500">
      {data.meta.MIN_DATE} to {data.meta.MAX_DATE} · {f(data.meta.RECORDS)} sales records
      {isFetching && " · updating..."}
    </p>
    {isError && <p className="text-xs text-rose-600">{error?.message}</p>}
  </div>

  <div className="flex flex-wrap items-center gap-2.5">
    <div className="flex rounded-lg bg-slate-100 p-[3px]">
      {["all", ...sheds.map(String)].map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => setShed(v)}
          className={`cursor-pointer rounded-md px-3 py-1.5 text-sm ${
            shed === v
              ? "bg-[#14213d] font-semibold text-white shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          {v === "all" ? "All sheds" : `Shed ${v}`}
        </button>
      ))}
    </div>
    <select
      aria-label="Month"
      value={month}
      onChange={(e) => setMonth(e.target.value)}
      className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-700"
    >
      <option value="all">All months</option>
      {MONTH_OPTIONS.map((m) => (
        <option key={m} value={m}>{monthLabel(m)}</option>
      ))}
    </select>
    <button type="button" disabled={isFetching} onClick={() => exportPDF(exportArgs())} className={exportClass}>
      <FileText className="h-4 w-4 text-rose-600" /> PDF
    </button>
    <button type="button" disabled={isFetching} onClick={() => exportExcel(exportArgs())} className={exportClass}>
      <FileSpreadsheet className="h-4 w-4 text-emerald-600" /> Excel
    </button>
  </div>
</div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {kpis.map(([label, value, sub, color]) => (
          <Card key={label} accent={color}>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
            <p className="my-0.5 text-2xl font-bold">{value}</p>
            <p className="text-xs text-muted-foreground">{sub}</p>
          </Card>
        ))}
      </div>

      {/* Shed-wise comparison */}
      <div className="pt-3">
        <h2 className="text-base font-semibold">Shed-wise comparison</h2>
        <p className="text-xs text-muted-foreground">Sheds side by side. Follows the month filter.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {sheds.map((id, i) => {
          const r = data.shed_wise.find((x) => x.SHED_ID === id) ?? {};
          return (
            <Card
              key={id}
              accent={SHED_COLORS[i % SHED_COLORS.length]}
              title={`Shed ${id}`}
              subtitle={`${num(r.REVENUE_SHARE_PCT).toFixed(1)}% of revenue · ${num(r.TRADING_DAYS)} trading days`}
            >
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  ["Revenue", tk(r.REVENUE)],
                  ["Units sold", f(r.UNITS_SOLD)],
                  ["Avg price", f2(r.AVG_PRICE)],
                  ["Sell-through", `${num(r.SELL_THROUGH_PCT).toFixed(1)}%`],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs uppercase text-muted-foreground">{label}</p>
                    <p className="text-xl font-bold">{value}</p>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}

        <ChartCard title="Monthly revenue by shed" subtitle="All months" config={charts.shedMonthlyRevenue} />
        <ChartCard title="Sell-through by shed" subtitle="Units sold ÷ produced, by month" config={charts.shedSellThrough} />
        <ChartCard wide title="Daily revenue by shed" subtitle="Selected month(s)" config={charts.shedDaily} />
        <ChartCard title="Revenue by price band and shed" subtitle="Price per unit" config={charts.shedPriceBand} />
        <ChartCard title="Units produced vs. sold by shed" subtitle="Selected month(s)" config={charts.shedProduction} />
        <Card wide title="Shed-wise monthly summary" subtitle="Revenue, units sold and sell-through by shed">
          <DataTable columns={shedSummaryColumns(sheds)} data={shedSummary} />
        </Card>
      </div>

      {/* Overview */}
      <h2 className="pt-3 text-base font-semibold">Overview (follows the shed filter above)</h2>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <ChartCard
          wide
          title="Daily revenue"
          subtitle={`${period} · ${shed === "all" ? "all sheds" : `Shed ${shed}`}`}
          config={charts.dailyRevenue}
        />
        <ChartCard title="Monthly revenue and average price" subtitle="Follows the shed filter" config={charts.monthlyRevenuePrice} />
        <ChartCard title="Production vs. units sold" subtitle="Follows the shed filter" config={charts.productionVsSold} />
        <ChartCard title="Revenue by shed" subtitle="Follows the month filter" config={charts.revenueByShed} />
        <ChartCard title="Revenue by price band" subtitle="Price per unit" config={charts.priceBand} />
        <Card wide title="Monthly summary" subtitle="Follows the shed filter">
          <DataTable columns={monthlyColumns} data={data.monthly} totalRow={data.monthly_total} />
        </Card>
        {/* <Card title="Top 8 invoices" subtitle="Follows both filters">
          <DataTable columns={invoiceColumns} data={data.top_invoices} />
        </Card>
        <Card title="Revenue by customer" subtitle="Follows both filters">
          <div className="max-h-[360px] overflow-y-auto">
            <DataTable columns={customerColumns} data={data.customer_revenue} />
          </div>
        </Card> */}
      </div>

      {/* <p className="text-xs text-muted-foreground">
        Revenue = units sold × price. Sell-through = units sold ÷ units produced.
      </p> */}
    </div>
  );
}