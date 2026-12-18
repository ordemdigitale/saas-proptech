/* components/dashboard/property-valuation-chart.tsx */
"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import type { ValuationPoint } from "@/lib/data/dashboard";
import { formatAxisK } from "@/lib/format";
import { ChartCard, LegendDots } from "./chart-card";

const config = {
  value: { label: "Valeur du bien", color: "var(--chart-1)" },
} satisfies ChartConfig;

export function PropertyValuationChart({ data }: { data: ValuationPoint[] }) {
  return (
    <ChartCard title="Valorisation du bien" filter="Villa – Cocody Angré">
      <LegendDots items={[{ label: config.value.label, color: config.value.color }]} />
      <ChartContainer config={config} className="mt-4 h-64 w-full">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="fillValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-value)" stopOpacity={0.35} />
              <stop offset="95%" stopColor="var(--color-value)" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="year" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis domain={[0, 80_000_000]} tickLine={false} axisLine={false} width={52} tickFormatter={formatAxisK} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Area dataKey="value" type="linear" stroke="var(--color-value)" strokeWidth={2} fill="url(#fillValue)" />
        </AreaChart>
      </ChartContainer>
    </ChartCard>
  );
}