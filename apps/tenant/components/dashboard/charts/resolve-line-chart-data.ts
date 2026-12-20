import { HubMonthlyInServiceCount } from "@repo/db/queries/get-actions/list-hub-monthly-in-service-counts";
import { tenantHub } from "@repo/db/queries/get-actions/types";
import { ChartConfig } from "@repo/ui/components/shadcn-ui/chart";
import { eachMonthOfInterval, startOfMonth, subMonths, format } from "date-fns";

/* This genereates the chart data for the tenant dashboard.
It returns how many assets are in service at the beginning end of each month. */

export function resolveLineChartData(
  monthlyInServiceCounts: HubMonthlyInServiceCount[],
  hubs: tenantHub[],
) {
  /* Get todays date.
    Use eachMonthOfInterval to grab the latest 6 months from the given date (now) */
  const now = new Date();
  const months = eachMonthOfInterval({
    start: startOfMonth(subMonths(now, 5)),
    end: startOfMonth(now),
  });

  const countsByHubMonth = new Map(
    monthlyInServiceCounts.map((row) => [
      `${row.hub_id}:${row.month.slice(0, 7)}`,
      row.in_service_count,
    ]),
  );

  /* Create the structure and data for the chartData.
  For each month, return a row including the month, the hub name and the count. */
  const chartData = months.map((month) => {
    const monthKey = format(month, "yyyy-MM");
    const row: Record<string, string | number> = {
      month: format(month, "MMM"),
    };

    for (const hub of hubs) {
      row[hub.id] = countsByHubMonth.get(`${hub.id}:${monthKey}`) ?? 0;
    }

    return row;
  });
  return chartData;
}

export function resolveChartConfig(hubs: tenantHub[]) {
  const chartConfig = Object.fromEntries(
    hubs.map((hub, i) => [
      hub.id,
      {
        label: hub.display_name,
        color: `var(--chart-${(i % 5) + 1})`,
      },
    ]),
  ) satisfies ChartConfig;
  return chartConfig;
}
