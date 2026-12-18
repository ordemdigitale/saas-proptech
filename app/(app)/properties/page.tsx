/** app/(app)/properties/page.tsx
 * 
*/
import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = { title: "Biens" };

export default function PropertiesPage() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
      <PageHeader title="Biens" description="Gérez votre parc immobilier." />
      <EmptyState
        icon={Building2}
        title="Aucun bien pour le moment"
        description="Vos biens apparaîtront ici. Cette page sera complétée dans une prochaine étape."
      />
    </div>
  );
}