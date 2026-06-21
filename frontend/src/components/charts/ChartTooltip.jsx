export function ChartTooltipContent({ active, payload, label, valueFormatter }) {
  if (!active || !payload?.length) return null;

  const item = payload[0];
  const displayValue = valueFormatter
    ? valueFormatter(item.value, item.name, item)
    : item.value;

  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      <p
        className="chart-tooltip__value"
        style={{ color: item.color || item.stroke || item.fill }}
      >
        {displayValue}
      </p>
    </div>
  );
}

export function makeChartTooltip(valueFormatter) {
  return function TooltipRenderer(props) {
    return <ChartTooltipContent {...props} valueFormatter={valueFormatter} />;
  };
}
