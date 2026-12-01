import type { HubMonthlyInServiceCount } from "@repo/db/queries/get-actions/list-hub-monthly-in-service-counts";
import { tenantHub } from "@repo/db/queries/get-actions/types";

import {
  resolveChartConfig,
  resolveLineChartData,
} from "../charts/in-service-chart";

import { ChartLineMultiple } from "@repo/ui/components/charts/multi-line-chart-card";
import { ChartRadar } from "@repo/ui/components/charts/radar-chart-card";
import resolveRadarChartData from "../charts/assets-per-hub";

export default function TenantDashboardStats({
  hubs,
  monthlyInServiceCounts,
}: {
  hubs: tenantHub[];
  monthlyInServiceCounts: HubMonthlyInServiceCount[];
}) {
  const lineChartData = resolveLineChartData(monthlyInServiceCounts, hubs);
  const radarChartData = resolveRadarChartData(hubs);
  const chartConfig = resolveChartConfig(hubs);

  // const statTileData = [
  //   {
  //     title: "Asset vs Hub Spread",
  //     data: "Phase 2 - Radar Chart",
  //   },
  //   {
  //     title: "Asset Service Status Spread",
  //     data: "Phase 2 - Pie Chart",
  //   },
  //   {
  //     title: "Out of Service Assets",
  //     data: "Phase 2",
  //   },
  // ] satisfies StatTileProps[];

  return (
    <section className="grid grid-cols-3 gap-4">
      <ChartRadar
        title="Assets per hub spread"
        description="This is the total number of assets including not in service."
        chartConfig={chartConfig}
        chartData={radarChartData}
        className="col-span-1"
      />
      <ChartLineMultiple
        className="col-span-3"
        title="In-service assets"
        description="In-service asset counts per hub over the last 6 months"
        chartConfig={chartConfig}
        chartData={lineChartData}
        footerSubtext="This is updated at the end of each month"
      />
    </section>
  );
}
