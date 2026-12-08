import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DEFAULT_FILTERS } from '../utils/search.js';

// Filters live in the URL, so results are shareable and the back button works.
export function useFilters() {
  const [params, setParams] = useSearchParams();

  const filters = useMemo(
    () => Object.fromEntries(
      Object.entries(DEFAULT_FILTERS).map(([key, fallback]) => [key, params.get(key) ?? fallback]),
    ),
    [params],
  );

  const setFilters = useCallback((patch) => {
    const next = { ...filters, ...patch };
    const query = Object.entries(next).filter(([k, v]) => v !== '' && v !== DEFAULT_FILTERS[k]);
    setParams(query, { replace: true, preventScrollReset: true });
  }, [filters, setParams]);

  const clearFilters = useCallback(() => setParams({}, { replace: true }), [setParams]);

  return { filters, setFilters, clearFilters };
}
