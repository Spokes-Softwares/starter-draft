import { resolveDonutChartData } from "@repo/ui/components/charts/donut-chart/resolve-donut-chart-data";
import { DonutChartCard } from "@repo/ui/components/charts/donut-chart/donut-chart-card";

export default function AssetServiceChart({
  title,
  description,
  counts,
}: {
  title: string;
  description: string;
  counts: {
    service_status: string;
    asset_count: number;
  }[];
}) {
  const { slices, totalAssets, chartConfig } = resolveDonutChartData(counts);
  const inServiceCount = counts.reduce((sum, row) => {
    if (row.service_status !== "in service") return sum;
    return sum + (row.asset_count ?? 0);
  }, 0);

  return (
    <DonutChartCard
      chartData={slices}
      chartConfig={chartConfig}
      heading={{ title, description }}
      donutText={`${((inServiceCount / totalAssets) * 100).toFixed(0)}% in service`}
      innerCount={inServiceCount}
    />
  );
}
