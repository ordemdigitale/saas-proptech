/** app/(app)/dashboard/page.tsx */
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Plus, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { StatCards } from "@/components/dashboard/stat-cards";
import { ChartCardSkeleton, StatCardsSkeleton } from "@/components/dashboard/skeletons";
import {
  PropertyUnitsSection, PropertyValuationSection, RentalPaymentsSection, TotalRevenueSection,
} from "@/components/dashboard/sections";

export const metadata: Metadata = { title: "Tableau de bord" };

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
      <PageHeader
        title="Tableau de bord"
        actions={
          <>
            <Button variant="outline">
              <SlidersHorizontal /> Personnaliser
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/properties" />}
              className="bg-foreground text-background hover:bg-foreground/90"
            >
              <Plus /> Ajouter un bien
            </Button>
          </>
        }
      />

      <Suspense fallback={<StatCardsSkeleton />}>
        <StatCards />
      </Suspense>

      <div className="grid gap-6 xl:grid-cols-2">
        <Suspense fallback={<ChartCardSkeleton />}><RentalPaymentsSection /></Suspense>
        <Suspense fallback={<ChartCardSkeleton />}><TotalRevenueSection /></Suspense>
        <Suspense fallback={<ChartCardSkeleton />}><PropertyUnitsSection /></Suspense>
        <Suspense fallback={<ChartCardSkeleton />}><PropertyValuationSection /></Suspense>
      </div>
    </div>
  );
}