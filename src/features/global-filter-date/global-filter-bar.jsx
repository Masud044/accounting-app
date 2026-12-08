import { useGlobalFilter, MONTHS, YEARS } from "./global-filter-date";

const selectClass =
  "text-xs border border-slate-200 rounded-md px-2 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-300 cursor-pointer";

const GlobalFilterBar = () => {
  const { filters, setFilters, reset } = useGlobalFilter();

  const onMonth = (val) =>
    setFilters((p) => ({ ...p, month: val ? Number(val) : "", date: "" }));
  const onYear = (val) =>
    setFilters((p) => ({ ...p, year: val ? Number(val) : "", date: "" }));
  const onDate = (val) => {
    if (val) {
      const d = new Date(val);
      setFilters({ date: val, month: d.getMonth() + 1, year: d.getFullYear() });
    } else {
      setFilters((p) => ({ ...p, date: "" }));
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 bg-card rounded-md shadow-sm p-3 mb-4">
      <span className="text-sm font-semibold mr-2">Date Filter</span>
      <select value={filters.month} onChange={(e) => onMonth(e.target.value)} className={selectClass}>
        {MONTHS.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
      </select>
      <select value={filters.year} onChange={(e) => onYear(e.target.value)} className={selectClass}>
        {YEARS.map((y) => <option key={y.value} value={y.value}>{y.label}</option>)}
      </select>
      <input type="date" value={filters.date} onChange={(e) => onDate(e.target.value)} className={selectClass} />
      <button
        onClick={reset}
        className="text-xs font-medium text-slate-400 hover:text-rose-500 px-2 py-1 rounded-md hover:bg-rose-50"
      >
        ✕
      </button>
    </div>
  );
};

export default GlobalFilterBar;