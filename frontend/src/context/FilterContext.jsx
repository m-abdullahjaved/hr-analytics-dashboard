import { createContext, useContext, useMemo, useState } from 'react';
import { validateFilters } from '../utils/validateFilters';

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function defaultStartDate() {
  const end = new Date();
  const start = new Date(end);
  start.setFullYear(start.getFullYear() - 1);
  return formatDate(start);
}

const defaultFilters = {
  start: defaultStartDate(),
  end: formatDate(new Date()),
  department: '',
  location: '',
};

const FilterContext = createContext(null);

export function FilterProvider({ children }) {
  const [filters, setFilters] = useState(defaultFilters);

  const filterError = useMemo(() => validateFilters(filters), [filters]);

  const filterParams = useMemo(() => {
    if (filterError) return null;

    const params = { start: filters.start, end: filters.end };
    if (filters.department) params.department = filters.department;
    if (filters.location) params.location = filters.location;
    return params;
  }, [filters, filterError]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <FilterContext.Provider
      value={{ filters, filterParams, filterError, updateFilter }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within FilterProvider');
  }
  return context;
}
