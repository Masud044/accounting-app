import { keepPreviousData, useQuery } from "@tanstack/react-query";

const BASE = import.meta.env.VITE_API_BASE_URL;

const fetchJSON = async (url) => {
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `${res.status} ${res.statusText}`);
  }
  const json = await res.json();
  return json.data ?? json;
};

export const useSalesDashboard = ({ fromDate, toDate, shedId }) =>
  useQuery({
    queryKey: ["sales-dashboard", fromDate, toDate, shedId],
    queryFn: () => {
      const params = new URLSearchParams();
      if (fromDate && toDate) {
        params.set("from_date", fromDate);
        params.set("to_date", toDate);
      }
      if (shedId !== "all") params.set("shed_id", shedId);
      return fetchJSON(`${BASE}/api/report/sale-dashboard?${params}`);
    },
    placeholderData: keepPreviousData, // filter bodlale page blink korbe na
    staleTime: 2 * 60 * 1000,
  });