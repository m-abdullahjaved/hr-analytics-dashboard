import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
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
import { formatPercent } from '../utils/formatters';

export default function Attrition() {
  const { data, loading, error } = usePageData('/attrition');

  const terminationSplit = [
    { name: 'Voluntary', value: data?.voluntary ?? 0 },
    { name: 'Involuntary', value: data?.involuntary ?? 0 },
  ];

  const byDepartment = data?.by_department || [];

  return (
    <div className="page">
      <PageHeader title="Attrition" subtitle="Turnover rates and termination breakdown" />
      <PageError message={error} />

      <div className="kpi-row">
        <KpiCard
          title="Attrition rate"
          variant="purple"
          loading={loading}
          value={formatPercent(data?.rate)}
        />
        <KpiCard
          title="Voluntary"
          variant="surface"
          loading={loading}
          value={data?.voluntary?.toLocaleString()}
        />
        <KpiCard
          title="Involuntary"
          variant="surface"
          loading={loading}
          value={data?.involuntary?.toLocaleString()}
        />
      </div>

      <div className="chart-stack">
        <ChartCard title="Attrition trend" loading={loading} empty={!data?.trend?.length}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data?.trend || []}>
              <CartesianGrid {...chartGrid} />
              <XAxis dataKey="month" axisLine={axisLine} tickLine={false} tick={axisTick} />
              <YAxis axisLine={axisLine} tickLine={false} tick={axisTick} unit="%" />
              <Line
                type="monotone"
                dataKey="rate"
                stroke={chartColors[2]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Tooltip content={makeChartTooltip((v) => `${v}%`)} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="chart-row">
          <ChartCard
            title="Voluntary vs involuntary"
            loading={loading}
            empty={!data?.voluntary && !data?.involuntary}
          >
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={terminationSplit}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={3}
                >
                  <Cell fill={chartColors[0]} />
                  <Cell fill={chartColors[2]} />
                </Pie>
                <Tooltip content={makeChartTooltip()} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="By department" loading={loading} empty={!byDepartment.length}>
            <ResponsiveContainer width="100%" height={280}>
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
                <YAxis axisLine={axisLine} tickLine={false} tick={axisTick} unit="%" />
                <Bar dataKey="rate" fill={chartColors[2]} radius={[4, 4, 0, 0]} />
                <Tooltip content={makeChartTooltip((v) => `${v}%`)} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </div>
  );
}
