import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import apiClient, { buildFilterParams } from '../api/client';
import ChartCard from '../components/ChartCard';
import { makeChartTooltip } from '../components/charts/ChartTooltip';
import KpiCard from '../components/KpiCard';
import PageHeader, { PageError } from '../components/PageHeader';
import { useFilters } from '../context/FilterContext';
import { axisLine, axisTick, chartColors, chartGrid } from '../utils/chartTheme';
import { formatDays, formatEnps, formatPercent, getErrorMessage } from '../utils/formatters';

export default function Overview() {
  const { filterParams, filterError } = useFilters();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [overview, setOverview] = useState(null);
  const [headcountTrend, setHeadcountTrend] = useState([]);
  const [attritionTrend, setAttritionTrend] = useState([]);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      if (filterError || !filterParams) {
        setOverview(null);
        setHeadcountTrend([]);
        setAttritionTrend([]);
        setLoading(false);
        setError(filterError);
        return;
      }

      setLoading(true);
      setError(null);
      const params = buildFilterParams(filterParams);

      try {
        const [overviewRes, headcountRes, attritionRes] = await Promise.all([
          apiClient.get('/overview', { params }),
          apiClient.get('/headcount', { params }),
          apiClient.get('/attrition', { params }),
        ]);

        if (cancelled) return;

        setOverview(overviewRes.data);
        setHeadcountTrend(headcountRes.data?.trend || []);
        setAttritionTrend(attritionRes.data?.trend || []);
      } catch (err) {
        if (!cancelled) {
          setOverview(null);
          setHeadcountTrend([]);
          setAttritionTrend([]);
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
  }, [filterParams, filterError]);

  return (
    <div className="page">
      <PageHeader title="Overview" subtitle="Key people metrics at a glance" />
      <PageError message={error} />

      <div className="kpi-row">
        <KpiCard
          title="Headcount"
          variant="cyan"
          loading={loading}
          value={overview?.headcount?.toLocaleString()}
          sparkline={headcountTrend.map((point) => point.count)}
        />
        <KpiCard
          title="Attrition rate (YTD)"
          variant="purple"
          loading={loading}
          value={formatPercent(overview?.attrition_rate)}
        />
        <KpiCard
          title="Avg time-to-hire"
          variant="surface"
          loading={loading}
          value={formatDays(overview?.avg_time_to_hire)}
        />
        <KpiCard
          title="Latest eNPS"
          variant="magenta"
          loading={loading}
          value={formatEnps(overview?.latest_enps)}
        />
      </div>

      <div className="chart-row">
        <ChartCard
          title="Headcount trend"
          subtitle="End of month, selected period"
          loading={loading}
          empty={!headcountTrend.length}
        >
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={headcountTrend}>
              <defs>
                <linearGradient id="headcountFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={chartColors[0]} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={chartColors[0]} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid {...chartGrid} />
              <XAxis dataKey="month" axisLine={axisLine} tickLine={false} tick={axisTick} />
              <YAxis axisLine={axisLine} tickLine={false} tick={axisTick} />
              <Area
                type="monotone"
                dataKey="count"
                stroke={chartColors[0]}
                strokeWidth={2}
                fill="url(#headcountFill)"
                dot={false}
                activeDot={{ r: 4, fill: chartColors[0] }}
              />
              <Tooltip content={makeChartTooltip((v) => v.toLocaleString())} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Attrition trend"
          subtitle="Monthly rate (%)"
          loading={loading}
          empty={!attritionTrend.length}
        >
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={attritionTrend}>
              <CartesianGrid {...chartGrid} />
              <XAxis dataKey="month" axisLine={axisLine} tickLine={false} tick={axisTick} />
              <YAxis
                axisLine={axisLine}
                tickLine={false}
                tick={axisTick}
                unit="%"
              />
              <Line
                type="monotone"
                dataKey="rate"
                stroke={chartColors[2]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: chartColors[2] }}
              />
              <Tooltip content={makeChartTooltip((v) => `${v}%`)} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
