import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import ChartCard from '../components/ChartCard';
import { makeChartTooltip } from '../components/charts/ChartTooltip';
import PageHeader, { PageError } from '../components/PageHeader';
import { usePageData } from '../hooks/usePageData';
import { axisLine, axisTick, chartColors, chartGrid } from '../utils/chartTheme';

function DiversityCompare({ title, overall, leadership, loading }) {
  const overallData = (overall || []).map((row) => ({
    group: row.group,
    pct: row.pct,
    count: row.count,
  }));

  const leadershipData = (leadership || []).map((row) => ({
    group: row.group,
    pct: row.pct,
    count: row.count,
  }));

  const tooltipPct = makeChartTooltip((v, _n, item) => {
    const count = item?.payload?.count;
    return count != null ? `${v}% (${count})` : `${v}%`;
  });

  return (
    <section className="diversity-section">
      <h2 className="diversity-section-title">{title}</h2>
      <div className="chart-row">
        <ChartCard title="Overall" loading={loading} empty={!overallData.length}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={overallData}>
              <CartesianGrid {...chartGrid} />
              <XAxis
                dataKey="group"
                axisLine={axisLine}
                tickLine={false}
                tick={axisTick}
                interval={0}
                angle={-20}
                textAnchor="end"
                height={60}
              />
              <YAxis
                axisLine={axisLine}
                tickLine={false}
                tick={axisTick}
                unit="%"
                domain={[0, 100]}
              />
              <Bar dataKey="pct" fill={chartColors[0]} radius={[4, 4, 0, 0]} />
              <Tooltip content={tooltipPct} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Leadership" loading={loading} empty={!leadershipData.length}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={leadershipData}>
              <CartesianGrid {...chartGrid} />
              <XAxis
                dataKey="group"
                axisLine={axisLine}
                tickLine={false}
                tick={axisTick}
                interval={0}
                angle={-20}
                textAnchor="end"
                height={60}
              />
              <YAxis
                axisLine={axisLine}
                tickLine={false}
                tick={axisTick}
                unit="%"
                domain={[0, 100]}
              />
              <Bar dataKey="pct" fill={chartColors[1]} radius={[4, 4, 0, 0]} />
              <Tooltip content={tooltipPct} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </section>
  );
}

export default function Diversity() {
  const { data, loading, error } = usePageData('/diversity');

  return (
    <div className="page">
      <PageHeader
        title="Diversity"
        subtitle="Overall workforce vs leadership representation"
      />
      <PageError message={error} />

      <DiversityCompare
        title="Gender"
        overall={data?.gender_overall}
        leadership={data?.gender_leadership}
        loading={loading}
      />

      <DiversityCompare
        title="Ethnicity"
        overall={data?.ethnicity_overall}
        leadership={data?.ethnicity_leadership}
        loading={loading}
      />
    </div>
  );
}
