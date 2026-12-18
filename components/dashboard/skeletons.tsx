/** components/dashboard/skeletons.tsx
 * Skeletons pour le tableau de bord, utilisés dans app/(app)/dashboard/page.tsx 
*/
import { Skeleton } from "@/components/ui/skeleton";

export const StatCardsSkeleton = () => (
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-xl" />)}
  </div>
);

export const ChartCardSkeleton = () => <Skeleton className="h-96 rounded-xl" />;