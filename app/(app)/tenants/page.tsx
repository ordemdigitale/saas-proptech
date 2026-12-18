/** app/(app)/tenants/page.tsx
 * 
*/
import type { Metadata } from "next";
import { Users } from "lucide-react";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = { title: "Locataires" };

export default function TenantsPage() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
      <PageHeader title="Locataires" description="Suivez vos locataires et leurs baux." />
      <EmptyState
        icon={Users}
        title="Aucun locataire pour le moment"
        description="Vos locataires apparaîtront ici. Cette page sera complétée dans une prochaine étape."
      />
    </div>
  );
}