import type { HubMonthlyInServiceCount } from "@repo/db/queries/get-actions/list-hub-monthly-in-service-counts";
import { TenantHub } from "@repo/db/queries/get-actions/types";
import { resolveDonutChartData } from "@repo/ui/components/charts/donut-chart/resolve-donut-chart-data";
import { DonutChartCard } from "@repo/ui/components/charts/donut-chart/donut-chart-card";
import {
  resolveChartConfig,
  resolveLineChartData,
} from "../charts/resolve-line-chart-data";

import { ChartLineMultiple } from "@repo/ui/components/charts/multi-line-chart-card";
import { ChartRadar } from "@repo/ui/components/charts/radar-chart-card";
import resolveRadarChartData from "../charts/resolve-radar-chart-data";
import { TenantAssetServiceCount } from "@repo/db/queries/get-actions/list-tenant-asset-service-counts";

export default function TenantDashboardStats({
  hubs,
  monthlyInServiceCounts,
  assetServiceCount,
}: {
  hubs: TenantHub[];
  monthlyInServiceCounts: HubMonthlyInServiceCount[];
  assetServiceCount: TenantAssetServiceCount[];
}) {
  const dataToResolve = assetServiceCount.flatMap((asset) => {
    if (asset.asset_count == null || asset.service_status == null) return [];

    return [
      {
        asset_count: asset.asset_count,
        service_status: asset.service_status,
      },
    ];
  });

  const lineChartData = resolveLineChartData(monthlyInServiceCounts, hubs);
  const radarChartData = resolveRadarChartData(hubs);
  const donutChartData = resolveDonutChartData(dataToResolve);
  const chartConfig = resolveChartConfig(hubs);

  return (
    <section className="grid gap-4">
      <div className="grid grid-cols-2 px-20 gap-10">
        <ChartRadar
        className="bg-sidebar"
          heading={{
            title: "Asset to hub spread",
            description: "See the spread of assets between all of your hubs",
          }}
          chartConfig={chartConfig}
          chartData={radarChartData}
          showLegend={true}
        />
        <DonutChartCard
        className="bg-sidebar"
          heading={{
            title: "Assets per service state",
            description: "View how many assets are in each state of service",
          }}
          chartConfig={donutChartData.chartConfig}
          chartData={donutChartData.slices}
          innerCount={donutChartData.totalAssets}
          showLegend={true}
          donutText="Total Assets"
          footer={{
            footerSubText: "footer sub text here",
            footerText: "footer text here ",
          }}
        />
      </div>
      <ChartLineMultiple
        className="w-full bg-sidebar"
        heading={{
          title: "In service assets",
          description:
            "View your in-service assets counts per hub over the last 6 months",
        }}
        chartConfig={chartConfig}
        chartData={lineChartData}
        footer={{
          footerSubText: "This is footer sub text",
          footerText: "This is footer text",
        }}
      />
    </section>
  );
}
