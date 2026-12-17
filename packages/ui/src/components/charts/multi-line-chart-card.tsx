"use client";

import { CartesianGrid, Line, LineChart, XAxis } from "recharts";
import { Card, CardContent, CardFooter } from "../shadcn-ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "../shadcn-ui/chart";
import { cn } from "../../lib/utils";
import { LineChartProps } from "./types";
import ChartFooter from "./chart-footer";
import { ChartHeader } from "./chart-header";

export function ChartLineMultiple({
  className,
  heading,
  chartConfig,
  chartData,
  xAxisKey = "month",
  footer,
  tickFormatter = (value) => value.slice(0, 3),
}: LineChartProps) {
  const lines = Object.keys(chartConfig);

  return (
    <Card className={cn(className)}>
      {heading && <ChartHeader heading={heading} />}
      <CardContent className="my-auto">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[220px] w-full"
        >
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey={xAxisKey}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={tickFormatter}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent className="capitalize"/>} />
            {lines.map((key) => (
              <Line
                key={key}
                dataKey={key}
                type="monotone"
                stroke={`var(--color-${key})`}
                strokeWidth={2}
                dot={false}
              />
            ))}
          </LineChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>{footer && <ChartFooter footer={footer} />}</CardFooter>
    </Card>
  );
}
