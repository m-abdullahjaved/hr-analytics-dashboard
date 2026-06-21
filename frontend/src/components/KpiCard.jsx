function Sparkline({ data, color = '#ffffff' }) {
  if (!data?.length) return null;

  const width = 80;
  const height = 32;
  const padding = 2;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((value, index) => {
      const x = padding + (index / (data.length - 1 || 1)) * (width - padding * 2);
      const y =
        height - padding - ((value - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg
      className="kpi-card__sparkline"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

function TrendDelta({ trend, onGradient }) {
  if (!trend?.label) return null;

  const direction = trend.direction || 'neutral';
  const arrow = direction === 'up' ? '▲' : direction === 'down' ? '▼' : '•';
  const className = onGradient
    ? 'kpi-card__trend'
    : `kpi-card__trend kpi-card__trend--${direction}`;

  return (
    <span className={className}>
      <span aria-hidden="true">{arrow}</span>
      <span>{trend.label}</span>
    </span>
  );
}

const VARIANTS = {
  surface: 'kpi-card--surface',
  cyan: 'kpi-card--gradient-cyan',
  purple: 'kpi-card--gradient-purple',
  magenta: 'kpi-card--gradient-magenta',
};

export default function KpiCard({
  title,
  value,
  subtitle,
  loading = false,
  trend,
  sparkline,
  variant = 'surface',
}) {
  const isGradient = variant !== 'surface';
  const showFooter = !loading && (trend?.label || sparkline?.length);

  return (
    <article
      className={`kpi-card ${VARIANTS[variant] || VARIANTS.surface}`}
      aria-busy={loading || undefined}
    >
      <p className="kpi-card__label">{title}</p>
      {loading ? (
        <div className="kpi-card__skeleton" aria-hidden="true" />
      ) : (
        <p className="kpi-card__value">{value ?? '—'}</p>
      )}
      {subtitle && !loading ? (
        <p className="kpi-card__subtitle">{subtitle}</p>
      ) : null}
      {showFooter ? (
        <div className="kpi-card__footer">
          <TrendDelta trend={trend} onGradient={isGradient} />
          <Sparkline data={sparkline} color={isGradient ? '#ffffff' : '#22d3ee'} />
        </div>
      ) : null}
    </article>
  );
}
