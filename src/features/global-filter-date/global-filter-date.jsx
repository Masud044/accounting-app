// import { createContext, useContext, useState } from "react";

// export const MONTHS = [
//   { label: "All", value: "" },
//   { label: "January", value: 1 },  { label: "February", value: 2 },
//   { label: "March", value: 3 },    { label: "April", value: 4 },
//   { label: "May", value: 5 },      { label: "June", value: 6 },
//   { label: "July", value: 7 },     { label: "August", value: 8 },
//   { label: "September", value: 9 },{ label: "October", value: 10 },
//   { label: "November", value: 11 },{ label: "December", value: 12 },
// ];

// const currentYear = new Date().getFullYear();
// export const YEARS = Array.from({ length: 2030 - currentYear + 1 }, (_, i) => {
//   const y = currentYear + i;
//   return { label: String(y), value: y };
// });

// const defaultFilters = () => ({
//   month: new Date().getMonth() + 1,
//   year: currentYear,
//   date: "",
// });

// const GlobalFilterContext = createContext(null);

// export const GlobalFilterProvider = ({ children }) => {
//   const [filters, setFilters] = useState(defaultFilters);
//   const reset = () => setFilters(defaultFilters());
//   return (
//     <GlobalFilterContext.Provider value={{ filters, setFilters, reset }}>
//       {children}
//     </GlobalFilterContext.Provider>
//   );
// };

// export const useGlobalFilter = () => {
//   const ctx = useContext(GlobalFilterContext);
//   if (!ctx) throw new Error("useGlobalFilter must be inside GlobalFilterProvider");
//   return ctx;
// };

// // API params banay: date thakle shudhu date, nahole month/year
// export const buildDateParams = (f) => {
//   const params = {};
//   if (f.date) params.date = f.date;
//   else {
//     if (f.month) params.month = f.month;
//     if (f.year) params.year = f.year;
//   }
//   return params;
// };

// export const filterLabel = (f) => {
//   if (f.date) return f.date;
//   const m = MONTHS.find((x) => x.value === f.month)?.label;
//   if (f.month && f.year) return `${m} ${f.year}`;
//   if (f.month) return m;
//   if (f.year) return String(f.year);
//   return "All time";
// };

import { createContext, useContext, useState } from "react";

export const MONTHS = [
  { label: "All", value: "" },
  { label: "January", value: 1 },  { label: "February", value: 2 },
  { label: "March", value: 3 },    { label: "April", value: 4 },
  { label: "May", value: 5 },      { label: "June", value: 6 },
  { label: "July", value: 7 },     { label: "August", value: 8 },
  { label: "September", value: 9 },{ label: "October", value: 10 },
  { label: "November", value: 11 },{ label: "December", value: 12 },
];

const currentYear = new Date().getFullYear();
const START_YEAR = 2026; // data entry shuru, sob somoy list e thakbe

export const YEARS = Array.from(
  { length: Math.max(2030, currentYear) - START_YEAR + 1 },
  (_, i) => ({ label: String(START_YEAR + i), value: START_YEAR + i })
);

const defaultFilters = () => ({
  month: new Date().getMonth() + 1,
  year: new Date().getFullYear(),
  date: "",
});

const GlobalFilterContext = createContext(null);

export const GlobalFilterProvider = ({ children }) => {
  const [filters, setFilters] = useState(defaultFilters);
  const reset = () => setFilters(defaultFilters());
  return (
    <GlobalFilterContext.Provider value={{ filters, setFilters, reset }}>
      {children}
    </GlobalFilterContext.Provider>
  );
};

export const useGlobalFilter = () => {
  const ctx = useContext(GlobalFilterContext);
  if (!ctx) throw new Error("useGlobalFilter must be inside GlobalFilterProvider");
  return ctx;
};

// API params banay: date thakle shudhu date, nahole month/year
export const buildDateParams = (f) => {
  const params = {};
  if (f.date) params.date = f.date;
  else {
    if (f.month) params.month = f.month;
    if (f.year) params.year = f.year;
  }
  return params;
};

export const filterLabel = (f) => {
  if (f.date) return f.date;
  const m = MONTHS.find((x) => x.value === f.month)?.label;
  if (f.month && f.year) return `${m} ${f.year}`;
  if (f.month) return m;
  if (f.year) return String(f.year);
  return "All time";
};