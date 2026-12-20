import { tenantHub } from "@repo/db/queries/get-actions/types";
import { RadarChartData } from "@repo/ui/components/charts/types";

const MIN_RADAR_POINTS = 6;

export default function resolveRadarChartData(
  hubs: tenantHub[],
): RadarChartData {
  const chartData = hubs.map((hub) => ({
    hubName: hub.display_name ?? hub.id,
    assetCount: hub.assets[0]?.count ?? 0,
  }));

  while (chartData.length < MIN_RADAR_POINTS) {
    const index = chartData.length + 1;
    chartData.push({
      hubName: `Hub ${index}`,
      assetCount: 0,
    });
  }

  return chartData;
}
