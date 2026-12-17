import type { AssetStatusTrendPoint } from "@repo/db/queries/get-actions/list-tenant-asset-status-trend";
import type {
  Asset,
  AssetServiceStatusList,
  AssetType,
  TenantHub,
} from "@repo/db/queries/get-actions/types";
import { resolveDonutChartData } from "@repo/ui/components/charts/donut-chart/resolve-donut-chart-data";
import { DonutChartCard } from "@repo/ui/components/charts/donut-chart/donut-chart-card";
import AssetFilters from "./asset-filters";
import type { AssetOverviewFilters } from "./asset-overview-params";
import AssetOverviewTable from "./asset-overview-table/table";
import { AssetsNoMatchesState } from "./assets-empty-state";
import StatusTrendChart from "./status-trend-chart";

type AssetsOverviewProps = {
  assets: Asset[];
  hubs: TenantHub[];
  statuses: AssetServiceStatusList[];
  assetTypes: AssetType[];
  trendPoints: AssetStatusTrendPoint[];
  filters: AssetOverviewFilters;
};

export default function AssetsOverview({
  assets,
  hubs,
  statuses,
  assetTypes,
  trendPoints,
  filters,
}: AssetsOverviewProps) {
  const selectedStatusName = filters.statusId
    ? (statuses.find((status) => status.id === filters.statusId)
        ?.service_name ?? null)
    : null;

  const filteredAssets = assets.filter((asset) => {
    if (filters.hubId && asset.hub_id !== filters.hubId) return false;
    if (filters.assetTypeId && asset.asset_type !== filters.assetTypeId) {
      return false;
    }
    if (selectedStatusName && asset.service_status !== selectedStatusName) {
      return false;
    }
    return true;
  });

  const statusCounts = Object.entries(
    filteredAssets.reduce<Record<string, number>>((acc, asset) => {
      acc[asset.service_status] = (acc[asset.service_status] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([service_status, asset_count]) => ({
    service_status,
    asset_count,
  }));

  const donutChartData = resolveDonutChartData(statusCounts);

  return (
    <div className="grid gap-6">
      <AssetFilters
        hubs={hubs}
        statuses={statuses}
        assetTypes={assetTypes}
        filters={filters}
      />

      {filteredAssets.length === 0 ? (
        <AssetsNoMatchesState />
      ) : (
        <>
          <section className="grid gap-x-10 grid-cols-3">
            <div className="col-span-2">
              <StatusTrendChart
                trendPoints={trendPoints}
                range={filters.range}
                statusId={filters.statusId}
                statusName={selectedStatusName}
              />
            </div>
            <div className="col-span-1">
              <DonutChartCard
                className="bg-sidebar"
                heading={{
                  title: "Asset service spread",
                  description:
                    "Check how many assets are in which states of service",
                }}
                chartConfig={donutChartData.chartConfig}
                chartData={donutChartData.slices}
                innerCount={donutChartData.totalAssets}
                showLegend={true}
                donutText="Total assets"
              />
            </div>
          </section>

          <section>
            <AssetOverviewTable data={filteredAssets} />
          </section>
        </>
      )}
    </div>
  );
}
