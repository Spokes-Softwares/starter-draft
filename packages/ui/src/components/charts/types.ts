import { ChartConfig } from "../shadcn-ui/chart";

export type ChartProps = {
  className?: string;
  title: string;
  description: string;
  /** Each key becomes a line. Colors resolve via `--color-{key}` from ChartContainer. */
  chartConfig: ChartConfig;
  /** Flat rows: x-axis value + one numeric field per config key. */
  chartData: Array<Record<string, string | number>>;
  /** Key on each data point used for the X axis. Defaults to `"month"`. */
  xAxisKey?: string;
  footerText?: string;
  footerSubtext?: string;
  /** Format X-axis tick labels. Defaults to first 3 characters. */
  tickFormatter?: (value: string) => string;
};
