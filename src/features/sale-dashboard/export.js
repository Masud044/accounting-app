import * as XLSX from "xlsx";
import { Chart } from "chart.js";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const num = (v) => (v == null ? "" : Number(v));

// PDF ar Excel duitar jonno ekbar-e table gula banano
function buildSections(data, period, shedLabel) {
  const s = data.summary;

  return [
    {
      name: "Summary",
      head: ["Metric", "Value"],
      rows: [
        ["Period", period],
        ["Shed", shedLabel],
        ["Revenue (Tk)", num(s.REVENUE)],
        ["Units sold", num(s.UNITS_SOLD)],
        ["Units produced", num(s.PRODUCED)],
        ["Units not sold", num(s.UNITS_NOT_SOLD)],
        ["Avg price / unit (Tk)", num(s.AVG_PRICE)],
        ["Sell-through %", num(s.SELL_THROUGH_PCT)],
        ["Trading days", num(s.TRADING_DAYS)],
        ["Avg daily revenue (Tk)", num(s.AVG_DAILY_REVENUE)],
      ],
    },
    {
      name: "Shed comparison",
      head: ["Shed", "Revenue", "Share %", "Units sold", "Produced", "Avg price", "Sell-through %", "Days"],
      rows: data.shed_wise.map((r) => [
        `Shed ${r.SHED_ID}`, num(r.REVENUE), num(r.REVENUE_SHARE_PCT), num(r.UNITS_SOLD),
        num(r.PRODUCED), num(r.AVG_PRICE), num(r.SELL_THROUGH_PCT), num(r.TRADING_DAYS),
      ]),
    },
    {
      name: "Monthly summary",
      head: ["Month", "Days", "Produced", "Sold", "Sell-through %", "Revenue", "Avg price"],
      rows: [...data.monthly, ...(data.monthly_total ? [data.monthly_total] : [])].map((r) => [
        r.MONTH ?? "Total", num(r.DAYS), num(r.PRODUCED), num(r.SOLD),
        num(r.SELL_THROUGH_PCT), num(r.REVENUE), num(r.AVG_PRICE),
      ]),
    },
    {
      name: "Shed monthly",
      head: ["Month", "Shed", "Revenue", "Units sold", "Produced", "Sell-through %"],
      rows: data.shed_monthly.map((r) => [
        r.MONTH, `Shed ${r.SHED_ID}`, num(r.REVENUE), num(r.UNITS_SOLD),
        num(r.PRODUCED), num(r.SELL_THROUGH_PCT),
      ]),
    },
    {
      name: "Daily revenue",
      head: ["Date", "Shed", "Revenue"],
      rows: data.daily.map((r) => [r.SALE_DATE, `Shed ${r.SHED_ID}`, num(r.REVENUE)]),
    },
    {
      name: "Price band",
      head: ["Price band", "Shed", "Units sold", "Revenue"],
      rows: data.price_bands.map((r) => [
        r.PRICE_BAND, `Shed ${r.SHED_ID}`, num(r.UNITS_SOLD), num(r.REVENUE),
      ]),
    },
    {
      name: "Top 8 invoices",
      head: ["Invoice", "Date", "Customer", "Qty", "Amount"],
      rows: data.top_invoices.map((r) => [
        r.INVOICE_ID, r.INVOICE_DATE, r.CUSTOMER_ID, num(r.TOT_QTY), num(r.TOT_AMT),
      ]),
    },
    {
      name: "Revenue by customer",
      head: ["Customer", "Invoices", "Units", "Revenue"],
      rows: data.customer_revenue.map((r) => [
        r.CUSTOMER_ID, num(r.INVOICES), num(r.UNITS), num(r.REVENUE),
      ]),
    },
  ];
}

export function exportExcel({ data, period, shedLabel, fileName }) {
  const wb = XLSX.utils.book_new();

  buildSections(data, period, shedLabel).forEach(({ name, head, rows }) => {
    const ws = XLSX.utils.aoa_to_sheet([head, ...rows]);
    ws["!cols"] = head.map((_, i) => ({ wch: i === 0 ? 24 : 16 }));
    XLSX.utils.book_append_sheet(wb, ws, name);
  });

  XLSX.writeFile(wb, `${fileName}.xlsx`);
}

// Chart-er canvas theke sorasori image nei (html2canvas Tailwind v4-er oklch color-e fail kore)
export function exportPDF({ data, period, shedLabel, fileName, container }) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const margin = 10;
  const width = doc.internal.pageSize.getWidth() - margin * 2;
  const bottom = doc.internal.pageSize.getHeight() - margin;
  let y = 15;

  const heading = (text, needed) => {
    if (y + needed > bottom) {
      doc.addPage();
      y = 15;
    }
    doc.setFontSize(11);
    doc.text(text, margin, y);
    y += 3;
  };

  const addTable = ({ name, head, rows }) => {
    heading(name, 25);
    autoTable(doc, {
      startY: y,
      head: [head],
      body: rows.map((row) =>
        row.map((v) => (typeof v === "number" ? v.toLocaleString("en-US", { maximumFractionDigits: 2 }) : v))
      ),
      margin: { left: margin, right: margin },
      styles: { fontSize: 8 },
      headStyles: { fillColor: [20, 33, 61] },
    });
    y = doc.lastAutoTable.finalY + 9;
  };

  doc.setFontSize(16);
  doc.text("Sales Performance Dashboard", margin, y);
  y += 6;
  doc.setFontSize(9);
  doc.text(`${period} | ${shedLabel} | Amounts in Tk`, margin, y);
  y += 9;

  // ID / month column text-i thakbe, tai comma bosbe na
  const sections = buildSections(data, period, shedLabel).map((section) =>
    ["Top 8 invoices", "Revenue by customer"].includes(section.name)
      ? {
          ...section,
          rows: section.rows.map((row) =>
            row.map((v, i) => (["Invoice", "Customer"].includes(section.head[i]) ? String(v ?? "") : v))
          ),
        }
      : section
  );

  sections.slice(0, 2).forEach(addTable);

  container.querySelectorAll("canvas[data-title]").forEach((canvas) => {
    // PDF-e lekha porar moto rakhte chart ta ek size-e enke image nei, tarpor ager size
    const chart = Chart.getChart(canvas);
    chart.resize(720, 300);
    const height = (canvas.height / canvas.width) * width;
    heading(canvas.dataset.title, height + 6);
    doc.addImage(canvas.toDataURL("image/png"), "PNG", margin, y, width, height, undefined, "FAST");
    chart.resize();
    y += height + 9;
  });

  // Daily ar price band chart-e ache, tai PDF-e table abar dilam na
  sections
    .slice(2)
    .filter((s) => !["Daily revenue", "Price band"].includes(s.name))
    .forEach(addTable);

  doc.save(`${fileName}.pdf`);
}