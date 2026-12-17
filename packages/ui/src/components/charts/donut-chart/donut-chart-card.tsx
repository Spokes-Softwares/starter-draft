"use client";

import { Label, Pie, PieChart } from "recharts";
import { DonutChartProps } from "../types";
import { Card, CardContent, CardFooter } from "../../shadcn-ui/card";
import { ChartHeader } from "../chart-header";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../../shadcn-ui/chart";
import ChartFooter from "../chart-footer";
import { cn } from "../../../lib/utils";

export function DonutChartCard({
  heading,
  chartData,
  innerCount,
  donutText,
  chartConfig,
  showLegend,
  footer,
  className
}: DonutChartProps) {
  function ChartLegend() {
    return (
      <div className="grid grid-cols-2 mx-auto">
        {chartData.map((slice) => (
          <div key={slice.status} className="flex items-center gap-1.5 px-4 mx-auto">
            <div
              className="h-2 w-2 shrink-0 rounded-[2px]"
              style={{ backgroundColor: slice.fill }}
            />
            <span className="capitalize">{chartConfig[slice.status]?.label ?? slice.status}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <Card className={cn(className, 'flex flex-col')}>
      {heading && <ChartHeader heading={heading} />}
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  hideLabel
                  nameKey="status"
                  className="w-48"
                />
              }
            />
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="status"
              innerRadius={60}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={(viewBox.cy || 0) - 1}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {innerCount.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground text-white"
                        >
                          {donutText}
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="grid gap-4 ">
        {showLegend && <ChartLegend />}
        {footer && <ChartFooter footer={footer} />}
      </CardFooter>
    </Card>
  );
}
