/** components/dashboard/stat-cards.tsx
 * 
*/
import { ArrowDown, ArrowUp, CalendarClock, Flag, HandCoins, Info, ReceiptText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getDashboardStats, type StatKey } from "@/lib/data/dashboard";
import { formatAmount, formatPercent, CURRENCY_SYMBOL } from "@/lib/format";
import { cn } from "@/lib/utils";

const icons = {
  received: HandCoins,
  upcoming: CalendarClock,
  overdue: Flag,
  expenses: ReceiptText,
} satisfies Record<StatKey, React.ComponentType<{ className?: string }>>;

export async function StatCards() {
  const stats = await getDashboardStats();

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((s) => {
        const Icon = icons[s.key];
        const up = s.change >= 0;
        const Trend = up ? ArrowUp : ArrowDown;
        return (
          <Card key={s.key}>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="size-4" />
                  </span>
                  <span className="text-sm font-medium">{s.label}</span>
                </div>
                <Info className="size-4 text-muted-foreground" />
              </div>
              <p className="flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="text-3xl font-semibold tracking-tight tabular-nums">
                    {formatAmount(s.value)}
                </span>
                <span className="text-sm font-medium text-muted-foreground">{CURRENCY_SYMBOL}</span>
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className={cn("flex items-center gap-1 font-medium", up ? "text-emerald-600" : "text-destructive")}>
                  <Trend className="size-3.5" />
                  {formatPercent(Math.abs(s.change))}
                </span>
                <span className="text-muted-foreground">vs mois dernier</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}