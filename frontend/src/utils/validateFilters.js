export function validateFilters(filters) {
  if (!filters.start || !filters.end) {
    return 'Start and end dates are required.';
  }
  if (filters.end < filters.start) {
    return 'End date must be on or after the start date.';
  }
  return null;
}
