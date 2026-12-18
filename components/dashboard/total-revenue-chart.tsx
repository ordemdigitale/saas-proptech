/** components/dashboard/total-revenue-chart.tsx */
"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import type { RevenuePoint } from "@/lib/data/dashboard";
import { formatAxisK } from "@/lib/format";
import { ChartCard, LegendDots } from "./chart-card";

const config = {
  income: { label: "Revenus", color: "var(--chart-1)" },
  expenses: { label: "Dépenses", color: "var(--chart-4)" },
} satisfies ChartConfig;

export function TotalRevenueChart({ data }: { data: RevenuePoint[] }) {
  return (
    <ChartCard title="Revenu total" filter="Cette année">
      <LegendDots items={Object.values(config).map((c) => ({ label: c.label, color: c.color }))} />
      <ChartContainer config={config} className="mt-4 h-64 w-full">
        <BarChart data={data} barGap={4} barCategoryGap="22%">
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis tickLine={false} axisLine={false} width={52} tickFormatter={formatAxisK} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="income" fill="var(--color-income)" radius={[6, 6, 0, 0]} />
          <Bar dataKey="expenses" fill="var(--color-expenses)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ChartContainer>
    </ChartCard>
  );
}