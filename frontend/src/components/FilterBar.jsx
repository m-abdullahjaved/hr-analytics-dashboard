import { useEffect, useState } from 'react';
import apiClient from '../api/client';
import { useFilters } from '../context/FilterContext';

export default function FilterBar() {
  const { filters, filterError, updateFilter } = useFilters();
  const [departments, setDepartments] = useState([]);
  const [locations, setLocations] = useState([]);
  const [filtersLoading, setFiltersLoading] = useState(true);
  const [filtersError, setFiltersError] = useState(null);

  const dateInvalid = filterError?.includes('date');

  useEffect(() => {
    setFiltersLoading(true);
    setFiltersError(null);

    apiClient
      .get('/filters')
      .then((response) => {
        setDepartments(response.data.departments || []);
        setLocations(response.data.locations || []);
      })
      .catch(() => {
        setDepartments([]);
        setLocations([]);
        setFiltersError('Could not load filter options. Check that the backend is running.');
      })
      .finally(() => setFiltersLoading(false));
  }, []);

  return (
    <div className="filter-bar">
      {filterError ? <div className="filter-bar-error">{filterError}</div> : null}
      {filtersError ? <div className="filter-bar-error">{filtersError}</div> : null}

      <div className="filter-bar-fields">
        <div className="filter-group">
          <label htmlFor="filter-start">Start</label>
          <input
            id="filter-start"
            type="date"
            value={filters.start}
            aria-invalid={dateInvalid || undefined}
            className={dateInvalid ? 'input-invalid' : undefined}
            onChange={(event) => updateFilter('start', event.target.value)}
          />
        </div>
        <div className="filter-group">
          <label htmlFor="filter-end">End</label>
          <input
            id="filter-end"
            type="date"
            value={filters.end}
            aria-invalid={dateInvalid || undefined}
            className={dateInvalid ? 'input-invalid' : undefined}
            onChange={(event) => updateFilter('end', event.target.value)}
          />
        </div>
        <div className="filter-group">
          <label htmlFor="filter-department">Department</label>
          <select
            id="filter-department"
            value={filters.department}
            disabled={filtersLoading}
            onChange={(event) => updateFilter('department', event.target.value)}
          >
            <option value="">All departments</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label htmlFor="filter-location">Location</label>
          <select
            id="filter-location"
            value={filters.location}
            disabled={filtersLoading}
            onChange={(event) => updateFilter('location', event.target.value)}
          >
            <option value="">All locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
