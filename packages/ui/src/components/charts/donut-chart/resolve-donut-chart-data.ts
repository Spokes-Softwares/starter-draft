import { ChartConfig } from "@repo/ui/components/shadcn-ui/chart";

export type DataToResolve = {
  asset_count: number;
  service_status: string;
}[];

export function resolveDonutChartData(dataToResolve: DataToResolve) {
  let totalAssets = 0;
  const chartConfig: ChartConfig = {};

  const slices = dataToResolve.flatMap((assetCount, index) => {
    if (!assetCount) return [];

    totalAssets += assetCount.asset_count;
    const status = assetCount.service_status;
    const color = `var(--chart-${(index % 5) + 1})`;

    chartConfig[status] = { label: status, color };

    return [{ status, count: assetCount.asset_count, fill: color }];
  });

  return { slices, totalAssets, chartConfig };
}
