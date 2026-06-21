const SKELETON_HEIGHTS = [55, 72, 48, 85, 62, 78];

function ChartSkeleton() {
  return (
    <div className="chart-card__skeleton" role="status" aria-label="Loading chart">
      <div className="chart-card__skeleton-bars">
        {SKELETON_HEIGHTS.map((height, index) => (
          <div
            key={index}
            className="chart-card__skeleton-bar"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function ChartEmpty({ message }) {
  return (
    <p className="chart-card__empty">
      <span className="chart-card__empty-icon" aria-hidden="true">
        —
      </span>
      <span>{message || 'No data available for the selected filters.'}</span>
    </p>
  );
}

export default function ChartCard({
  title,
  subtitle,
  footer,
  loading,
  empty,
  emptyMessage,
  children,
}) {
  return (
    <section className="chart-card" aria-busy={loading || undefined}>
      <header className="chart-card__header">
        <h2 className="chart-card__title">{title}</h2>
        {subtitle ? <p className="chart-card__subtitle">{subtitle}</p> : null}
      </header>
      <div className="chart-card__body">
        {loading ? <ChartSkeleton /> : null}
        {!loading && empty ? <ChartEmpty message={emptyMessage} /> : null}
        {!loading && !empty ? children : null}
      </div>
      {footer && !loading && !empty ? (
        <footer className="chart-card__footer">{footer}</footer>
      ) : null}
    </section>
  );
}
