import { resolveDonutChartData } from "@repo/ui/components/charts/donut-chart/resolve-donut-chart-data";
import { DonutChartCard } from "@repo/ui/components/charts/donut-chart/donut-chart-card";

export type AssetTypeChartProps = {
  title: string;
  description: string;
  counts: {
    asset_type: string | null;
    asset_count: number | null;
  }[];
};

export default function AssetTypeChart({
  counts,
  title,
  description,
}: AssetTypeChartProps) {
  const { slices, totalAssets, chartConfig } = resolveDonutChartData(
    counts.map((row) => ({
      service_status: row.asset_type ?? "Unknown",
      asset_count: row.asset_count ?? 0,
    })),
  );

  return (
    <DonutChartCard
      chartData={slices}
      chartConfig={chartConfig}
      heading={{ title, description }}
      innerCount={totalAssets}
      donutText="Total Assets"
    />
  );
}
