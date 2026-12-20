import { ChartConfig } from "../shadcn-ui/chart";

interface ChartProps {
  className?: string;
  heading?: ChartHeading;
  /** Each key becomes a line. Colors resolve via `--color-{key}` from ChartContainer. */
  chartConfig: ChartConfig;
  /** Key on each data point used for the X axis. Defaults to `"month"`. */
  xAxisKey?: string;
  footer?: ChartFooterProps | undefined;
  showLegend?: boolean;
  /** Format X-axis tick labels. Defaults to first 3 characters. */
  tickFormatter?: (value: string) => string;
}

export type ChartFooterProps = {
  footerText?: string;
  footerSubText?: string;
};

export type ChartHeading = {
  title?: string;
  description?: string;
};
type Slice = {
  status: string;
  count: number;
  fill: string;
};

export type RadarChartData = {
  hubName: string;
  assetCount: number;
}[];

export type LineChartData = Record<string, string | number>[];

export interface DonutChartProps extends ChartProps {
  innerCount: number;
  donutText: string;
  chartData: Slice[];
}

export interface RadarChartProps extends ChartProps {
  chartData: RadarChartData;
}

export interface LineChartProps extends ChartProps {
  chartData: LineChartData;
}
