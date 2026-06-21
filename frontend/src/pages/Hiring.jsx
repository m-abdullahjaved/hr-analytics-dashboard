import {
  Bar,
  BarChart,
  CartesianGrid,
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
import { formatDays } from '../utils/formatters';

export default function Hiring() {
  const { data, loading, error } = usePageData('/hiring');

  const byDepartment = (data?.by_department || []).map((row) => ({
    department: row.department,
    avgDays: row.avg_days,
    count: row.count,
  }));

  return (
    <div className="page">
      <PageHeader title="Hiring" subtitle="Time-to-hire and open requisitions" />
      <PageError message={error} />

      <div className="kpi-row">
        <KpiCard
          title="Avg time-to-hire"
          variant="cyan"
          loading={loading}
          value={formatDays(data?.avg_time_to_hire)}
        />
        <KpiCard
          title="Open requisitions"
          variant="purple"
          loading={loading}
          value={data?.open_reqs?.toLocaleString()}
        />
      </div>

      <div className="chart-stack">
        <ChartCard title="Time-to-hire trend" loading={loading} empty={!data?.trend?.length}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data?.trend || []}>
              <CartesianGrid {...chartGrid} />
              <XAxis dataKey="month" axisLine={axisLine} tickLine={false} tick={axisTick} />
              <YAxis axisLine={axisLine} tickLine={false} tick={axisTick} unit=" d" />
              <Line
                type="monotone"
                dataKey="avg_days"
                stroke={chartColors[4]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Tooltip content={makeChartTooltip((v) => `${v} days`)} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Avg time-to-hire by department"
          loading={loading}
          empty={!byDepartment.length}
        >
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
              <YAxis axisLine={axisLine} tickLine={false} tick={axisTick} unit=" d" />
              <Bar dataKey="avgDays" fill={chartColors[4]} radius={[4, 4, 0, 0]} />
              <Tooltip content={makeChartTooltip((v) => `${v} days`)} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
