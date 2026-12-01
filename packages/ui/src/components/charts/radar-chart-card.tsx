"use client";

import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../shadcn-ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../shadcn-ui/chart";
import { ChartProps } from "./types";
import { cn } from "../../lib/utils";

export function ChartRadar({
  className,
  title,
  description,
  chartConfig,
  chartData,
  footerText,
  footerSubtext,
}: ChartProps) {
  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-[250px]"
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
              fillOpacity={0.6}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          {footerText}
        </div>
        <div className="flex items-center gap-2 leading-none text-muted-foreground">
          {footerSubtext}
        </div>
      </CardFooter>
    </Card>
  );
}
