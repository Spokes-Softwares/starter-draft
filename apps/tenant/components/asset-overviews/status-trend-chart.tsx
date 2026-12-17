"use client";

import type {
  AssetStatusTrendPoint,
} from "@repo/db/queries/get-actions/list-tenant-asset-status-trend";
import { ChartLineMultiple } from "@repo/ui/components/charts/multi-line-chart-card";
import { resolveStatusTrendChartData } from "./resolve-status-trend-chart-data";
import {
  ASSET_OVERVIEW_RANGES,
  type AssetOverviewRangeKey,
} from "./asset-overview-params";

type StatusTrendChartProps = {
  trendPoints: AssetStatusTrendPoint[];
  range: AssetOverviewRangeKey;
  statusId: string | null;
  statusName: string | null;
};

export default function StatusTrendChart({
  trendPoints,
  range,
  statusId,
  statusName,
}: StatusTrendChartProps) {
  const rangeConfig = ASSET_OVERVIEW_RANGES[range];
  const { chartConfig, chartData } = resolveStatusTrendChartData(
    trendPoints,
    rangeConfig.bucket,
    statusId,
  );

  if (chartData.length === 0 || Object.keys(chartConfig).length === 0) {
    return null;
  }

  const rangeLabel = rangeConfig.label.toLowerCase();
  const heading = statusId
    ? {
        title: `${statusName ?? "Status"} by hub`,
        description: `How many assets were ${statusName ?? "in this status"} at each hub across ${rangeLabel}`,
      }
    : {
        title: "Service status over time",
        description: `How many assets were in each status across ${rangeLabel}`,
      };

  return (
    <ChartLineMultiple
      className="w-full bg-sidebar h-full"
      heading={heading}
      chartConfig={chartConfig}
      chartData={chartData}
      xAxisKey="bucket"
      tickFormatter={(value) => value}
    />
  );
}
