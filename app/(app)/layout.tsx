/** app/(app)/layout.tsx */
import { Suspense } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Topbar } from "@/components/layout/topbar";
import { requireSession } from "@/lib/session";


// Garde d'affichage uniquement : un layout n'est pas ré-exécuté lors des
// navigations entre pages. La vraie protection des données doit être dans
// chaque fonction d'accès aux données (await requireSession()).
async function AuthGate({ children }: { children: React.ReactNode }) {
  await requireSession(); // redirige vers /login si pas de session valide
  return <>{children}</>;
}

function AppShellFallback() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <Skeleton className="h-8 w-48" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-xl" />)}
      </div>
    </div>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-muted/40">
        <Topbar />
        <Suspense fallback={<AppShellFallback />}>
          <AuthGate>{children}</AuthGate>
        </Suspense>
      </SidebarInset>
    </SidebarProvider>
  );
}