import type { Asset } from "@repo/db/queries/get-actions/types";
import StatTile, {
  type StatTileProps,
} from "@repo/ui/components/dashboards/stat-tile";
import AssetsDataTable from "./list-hub-assets-table/table";
import { resolveDonutChartData } from "@repo/ui/components/charts/donut-chart/resolve-donut-chart-data";
import { DonutChartCard } from "@repo/ui/components/charts/donut-chart/donut-chart-card";

export default function HubAssetOverview({ assets }: { assets: Asset[] }) {
  const dataToResolve = Object.entries(
    assets.reduce<Record<string, number>>((acc, asset) => {
      acc[asset.service_status] = (acc[asset.service_status] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([service_status, asset_count]) => ({
    service_status,
    asset_count,
  }));

  const donutChartData = resolveDonutChartData(dataToResolve);

  return (
    <div className="grid gap-4">
      <section className="grid grid-cols-3 gap-4">
        <DonutChartCard
          heading={{
            title: "Asset service spread",
            description: "Check how many assets are in which states of service",
          }}
          chartConfig={donutChartData.chartConfig}
          chartData={donutChartData.slices}
          innerCount={donutChartData.totalAssets}
          showLegend={true}
          donutText="Total assets"
        />
      </section>
      <section>
        <AssetsDataTable data={assets} />
      </section>
    </div>
  );
}
