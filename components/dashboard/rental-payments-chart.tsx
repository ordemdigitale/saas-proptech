/** components/dashboard/rental-payments-chart.tsx
 * 
*/
"use client";

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import type { RentalPoint } from "@/lib/data/dashboard";
import { formatAxisK } from "@/lib/format";
import { ChartCard, LegendDots } from "./chart-card";

const config = {
  income: { label: "Revenus locatifs", color: "var(--chart-1)" },
  expenses: { label: "Dépenses", color: "var(--chart-2)" },
  maintenance: { label: "Maintenance", color: "var(--chart-3)" },
} satisfies ChartConfig;

export function RentalPaymentsChart({ data }: { data: RentalPoint[] }) {
  return (
    <ChartCard title="Paiements locatifs" filter="30 jours">
      <LegendDots items={Object.values(config).map((c) => ({ label: c.label, color: c.color }))} />
      <ChartContainer config={config} className="mt-4 h-64 w-full">
        <LineChart data={data}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis tickLine={false} axisLine={false} width={52} tickFormatter={formatAxisK} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Line dataKey="income" type="monotone" stroke="var(--color-income)" strokeWidth={2} dot={false} />
          <Line dataKey="maintenance" type="monotone" stroke="var(--color-maintenance)" strokeWidth={2} dot={false} />
          <Line dataKey="expenses" type="monotone" stroke="var(--color-expenses)" strokeWidth={2} dot={false} />
        </LineChart>
      </ChartContainer>
    </ChartCard>
  );
}