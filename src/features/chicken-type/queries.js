import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const BASE = import.meta.env.VITE_API_BASE_URL;

// backend-er app.use() path-er sathe milte hobe
const API = `${BASE}/api/chicken-types`;

export const chickenTypeKeys = {
  all:    ["chickenType"],
  list:   () => [...chickenTypeKeys.all, "list"],
  detail: (id) => [...chickenTypeKeys.all, "detail", id],
};

const fetchJSON = async (url, options = {}) => {
  const res = await fetch(url, options);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `${res.status} ${res.statusText}`);
  }
  const json = await res.json();
  return json.data ?? json;
};

const send = (url, method, data) =>
  fetchJSON(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

// Chicken project-er LOV + list page, duita-i eta use korbe
export const useAllChickenTypes = () =>
  useQuery({
    queryKey: chickenTypeKeys.list(),
    queryFn: () => fetchJSON(API),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    retry: 2,
    throwOnError: false,
  });

export const useChickenTypeById = (id) =>
  useQuery({
    queryKey: chickenTypeKeys.detail(id),
    queryFn: () => fetchJSON(`${API}/${id}`),
    enabled: !!id,
    refetchOnWindowFocus: false,
    throwOnError: false,
  });

// Type bodlale chicken project list-o refresh hobe (project query key miliye nin)
const useTypeMutation = (mutationFn) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: chickenTypeKeys.all });
      qc.invalidateQueries({ queryKey: ["chickenProject"] });
    },
  });
};

export const useCreateChickenType = () => useTypeMutation((data) => send(API, "POST", data));

export const useUpdateChickenType = () =>
  useTypeMutation(({ id, data }) => send(`${API}/${id}`, "PUT", data));

export const useDeleteChickenType = () =>
  useTypeMutation((id) => fetchJSON(`${API}/${id}`, { method: "DELETE" }));