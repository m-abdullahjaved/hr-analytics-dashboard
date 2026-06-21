/** Chart palette — hex values for Recharts SVG (mirrors CSS tokens) */
export const chartColors = [
  '#22d3ee',
  '#a855f7',
  '#ec4899',
  '#6366f1',
  '#14b8a6',
  '#64748b',
];

export const chartGrid = {
  stroke: 'rgba(255, 255, 255, 0.06)',
  strokeDasharray: '3 3',
  vertical: false,
};

export const axisTick = {
  fill: '#94a3b8',
  fontSize: 12,
};

export const axisLine = {
  stroke: 'transparent',
};

export function formatAxisNumber(value) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}k`;
  return value;
}
