import { useEffect, useState } from 'react';
import apiClient, { buildFilterParams } from '../api/client';
import { useFilters } from '../context/FilterContext';
import { getErrorMessage } from '../utils/formatters';

export function usePageData(endpoint) {
  const { filterParams, filterError } = useFilters();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      if (filterError || !filterParams) {
        setData(null);
        setLoading(false);
        setError(filterError);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await apiClient.get(endpoint, {
          params: buildFilterParams(filterParams),
        });
        if (!cancelled) setData(response.data);
      } catch (err) {
        if (!cancelled) {
          setData(null);
          setError(getErrorMessage(err));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => {
      cancelled = true;
    };
  }, [endpoint, filterParams, filterError]);

  return { data, loading, error };
}
