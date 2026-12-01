"use client";

import { CartesianGrid, Line, LineChart, XAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "../shadcn-ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "../shadcn-ui/chart";
import { cn } from "../../lib/utils";
import { Heading } from "../shadcn-ui/heading";
import { ChartProps } from "./types";

export function ChartLineMultiple({
  className,
  title,
  description,
  chartConfig,
  chartData,
  xAxisKey = "month",
  footerText,
  footerSubtext,
  tickFormatter = (value) => value.slice(0, 3),
}: ChartProps) {
  const lines = Object.keys(chartConfig);

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <Heading variant="h4">{title}</Heading>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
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
            <ChartLegend content={<ChartLegendContent />} />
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
      {(footerText || footerSubtext) && (
        <CardFooter>
          <div className="flex w-full items-start gap-2 text-sm">
            <div className="grid gap-2">
              {footerText ? (
                <div className="flex items-center gap-2 leading-none font-medium">
                  {footerText}
                </div>
              ) : null}
              {footerSubtext ? (
                <div className="flex items-center gap-2 leading-none text-muted-foreground">
                  {footerSubtext}
                </div>
              ) : null}
            </div>
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
