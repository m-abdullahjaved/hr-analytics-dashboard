import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import ChartCard from '../components/ChartCard';
import { makeChartTooltip } from '../components/charts/ChartTooltip';
import KpiCard from '../components/KpiCard';
import PageHeader, { PageError } from '../components/PageHeader';
import { usePageData } from '../hooks/usePageData';
import { axisLine, axisTick, chartColors, chartGrid } from '../utils/chartTheme';
import { formatEnps } from '../utils/formatters';

export default function Satisfaction() {
  const { data, loading, error } = usePageData('/satisfaction');

  const byDepartment = (data?.by_department || []).map((row) => ({
    department: row.department,
    enps: row.enps,
    engagement: row.engagement_avg,
  }));

  return (
    <div className="page">
      <PageHeader title="Satisfaction" subtitle="eNPS and engagement trends" />
      <PageError message={error} />

      <div className="kpi-row">
        <KpiCard
          title="eNPS"
          variant="magenta"
          loading={loading}
          value={formatEnps(data?.enps)}
        />
        <KpiCard
          title="Engagement avg"
          variant="surface"
          loading={loading}
          value={data?.engagement_avg?.toFixed(2)}
          subtitle="1–5 scale"
        />
      </div>

      <div className="chart-stack">
        <div className="chart-row">
          <ChartCard title="eNPS trend" loading={loading} empty={!data?.enps_trend?.length}>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={data?.enps_trend || []}>
                <CartesianGrid {...chartGrid} />
                <XAxis dataKey="month" axisLine={axisLine} tickLine={false} tick={axisTick} />
                <YAxis
                  axisLine={axisLine}
                  tickLine={false}
                  tick={axisTick}
                  domain={[-100, 100]}
                />
                <Line
                  type="monotone"
                  dataKey="enps"
                  stroke={chartColors[2]}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
                <Tooltip content={makeChartTooltip((v) => formatEnps(v))} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="Engagement trend"
            loading={loading}
            empty={!data?.engagement_trend?.length}
          >
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={data?.engagement_trend || []}>
                <CartesianGrid {...chartGrid} />
                <XAxis dataKey="month" axisLine={axisLine} tickLine={false} tick={axisTick} />
                <YAxis
                  axisLine={axisLine}
                  tickLine={false}
                  tick={axisTick}
                  domain={[1, 5]}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke={chartColors[4]}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
                <Tooltip content={makeChartTooltip((v) => v.toFixed(2))} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <ChartCard title="By department" loading={loading} empty={!byDepartment.length}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={byDepartment}>
              <CartesianGrid {...chartGrid} />
              <XAxis
                dataKey="department"
                axisLine={axisLine}
                tickLine={false}
                tick={axisTick}
                interval={0}
                angle={-25}
                textAnchor="end"
                height={70}
              />
              <YAxis yAxisId="left" axisLine={axisLine} tickLine={false} tick={axisTick} />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[1, 5]}
                axisLine={axisLine}
                tickLine={false}
                tick={axisTick}
              />
              <Legend />
              <Bar
                yAxisId="left"
                dataKey="enps"
                name="eNPS"
                fill={chartColors[2]}
                radius={[4, 4, 0, 0]}
              />
              <Bar
                yAxisId="right"
                dataKey="engagement"
                name="Engagement"
                fill={chartColors[4]}
                radius={[4, 4, 0, 0]}
              />
              <Tooltip content={makeChartTooltip()} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
