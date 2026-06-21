import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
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

export default function Headcount() {
  const { data, loading, error } = usePageData('/headcount');

  const byDepartment = (data?.by_department || []).map((row) => ({
    name: row.department,
    count: row.count,
  }));

  const byLocation = (data?.by_location || []).map((row) => ({
    name: row.location,
    count: row.count,
  }));

  return (
    <div className="page">
      <PageHeader title="Headcount" subtitle="Current workforce size and distribution" />
      <PageError message={error} />

      <div className="kpi-row kpi-row--single">
        <KpiCard
          title="Total headcount"
          variant="cyan"
          loading={loading}
          value={data?.total?.toLocaleString()}
          sparkline={(data?.trend || []).map((p) => p.count)}
        />
      </div>

      <div className="chart-stack">
        <ChartCard title="Headcount trend" loading={loading} empty={!data?.trend?.length}>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data?.trend || []}>
              <defs>
                <linearGradient id="hcTrend" x1="0" y1="0" x2="0" y2="1">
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
                fill="url(#hcTrend)"
                dot={false}
              />
              <Tooltip content={makeChartTooltip((v) => v.toLocaleString())} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="chart-row">
          <ChartCard title="By department" loading={loading} empty={!byDepartment.length}>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={byDepartment} layout="vertical" margin={{ left: 8 }}>
                <CartesianGrid {...chartGrid} />
                <XAxis type="number" axisLine={axisLine} tickLine={false} tick={axisTick} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={100}
                  axisLine={axisLine}
                  tickLine={false}
                  tick={axisTick}
                />
                <Bar dataKey="count" fill={chartColors[1]} radius={[0, 4, 4, 0]} />
                <Tooltip content={makeChartTooltip((v) => v.toLocaleString())} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="By location" loading={loading} empty={!byLocation.length}>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={byLocation}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={95}
                  paddingAngle={2}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {byLocation.map((entry, index) => (
                    <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
                  ))}
                </Pie>
                <Tooltip content={makeChartTooltip((v) => v.toLocaleString())} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </div>
  );
}
