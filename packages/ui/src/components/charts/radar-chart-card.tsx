"use client";

import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";

import { Card, CardContent, CardFooter } from "../shadcn-ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../shadcn-ui/chart";
import { RadarChartData, RadarChartProps } from "./types";
import { cn } from "../../lib/utils";
import ChartFooter from "./chart-footer";
import { ChartHeader } from "./chart-header";

export function ChartRadar({
  className,
  heading,
  chartConfig,
  chartData,
  footer,
  showLegend,
}: RadarChartProps) {
  function ChartLegend({ chartData }: { chartData: RadarChartData }) {
    return (
      <section className="text-xs mx-auto grid grid-cols-3 gap-1.5">
        {chartData.map((hub, index) => (
          <div key={index} className="flex flex-row items-center gap-1.5 px-4">
            <div
              className="h-2 w-2 shrink-0 rounded-[2px]"
              style={{ backgroundColor: "var(--chart-1)" }}
            />
            <span className="text-muted-foreground">{hub.hubName}</span>
            <span>{hub.assetCount}</span>
          </div>
        ))}
      </section>
    );
  }

  return (
    <Card className={cn(className)}>
      {heading && <ChartHeader heading={heading} />}
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-[250px] w-full"
        >
          <RadarChart
            data={chartData}
            outerRadius="80%"
            margin={{ top: 16, right: 24, bottom: 16, left: 24 }}
          >
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <PolarAngleAxis dataKey="hubName" />
            <PolarGrid />
            <Radar
              dataKey="assetCount"
              fill="var(--chart-1)"
              fillOpacity={0.8}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        {showLegend && <ChartLegend chartData={chartData} />}
        {footer && <ChartFooter footer={footer} />}
      </CardFooter>
    </Card>
  );
}
