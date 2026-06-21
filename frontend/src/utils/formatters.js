export function formatPercent(value) {
  if (value == null) return '—';
  return `${value.toFixed(1)}%`;
}

export function formatDays(value) {
  if (value == null) return '—';
  return `${value.toFixed(1)} days`;
}

export function formatEnps(value) {
  if (value == null) return '—';
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}`;
}

export function getErrorMessage(err) {
  if (err.response?.data?.errors) {
    return 'Invalid filters — check date range and selections.';
  }
  return 'Could not load data. Try refreshing, or restart with: docker compose up --build';
}
