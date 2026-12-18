/* components/dashboard/property-units-chart.tsx */
"use client";

import { Label, Pie, PieChart } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import type { UnitSlice } from "@/lib/data/dashboard";
import { ChartCard, LegendDots } from "./chart-card";

const config = {
  booked: { label: "Réservées", color: "var(--chart-2)" },
  occupied: { label: "Occupées", color: "var(--chart-1)" },
  vacant: { label: "Vacantes", color: "var(--chart-5)" },
} satisfies ChartConfig;

export function PropertyUnitsChart({ data }: { data: UnitSlice[] }) {
  const total = data.reduce((sum, d) => sum + d.units, 0);
  const chartData = data.map((d) => ({ ...d, fill: `var(--color-${d.status})` }));

  return (
    <ChartCard title="Unités du parc">
      <ChartContainer config={config} className="mx-auto aspect-square h-64">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="status" />} />
          <Pie
            data={chartData}
            dataKey="units"
            nameKey="status"
            innerRadius={78}
            outerRadius={110}
            paddingAngle={2}
            cornerRadius={8}
            strokeWidth={0}
          >
            <Label
              content={({ viewBox }) => {
                if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox)) return null;
                return (
                  <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                    <tspan x={viewBox.cx} y={viewBox.cy} className="fill-foreground text-3xl font-bold">
                      {total}
                    </tspan>
                    <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) + 24} className="fill-muted-foreground text-sm">
                      Unités au total
                    </tspan>
                  </text>
                );
              }}
            />
          </Pie>
        </PieChart>
      </ChartContainer>
      <div className="mt-4 flex justify-center">
        <LegendDots items={Object.values(config).map((c) => ({ label: c.label, color: c.color }))} />
      </div>
    </ChartCard>
  );
}