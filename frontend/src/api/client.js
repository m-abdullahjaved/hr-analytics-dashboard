import axios from 'axios';

const apiClient = axios.create({
  // Relative URL → Vite dev server proxies /api to the backend (works in Docker + local dev)
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

export function buildFilterParams(filters) {
  const params = {};
  if (filters.start) params.start = filters.start;
  if (filters.end) params.end = filters.end;
  if (filters.department) params.department = filters.department;
  if (filters.location) params.location = filters.location;
  return params;
}

export default apiClient;
