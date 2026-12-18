/** components/layout/topbar.tsx
 * Barre de navigation supérieure, utilisée dans le layout app/(app)/layout.tsx
 * Composant serveur, synchrone
*/
import { Suspense } from "react";
import { Bell, MessageSquare, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserNav } from "./user-nav";

export function Topbar() {
  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b bg-background px-4">
      <SidebarTrigger />
      <Separator orientation="vertical" className="h-5" />

      <div className="relative w-full max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Rechercher un bien, un locataire…" className="pl-9 pr-12" />
        <kbd className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground sm:block">
          ⌘K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-1">
        <Button variant="ghost" size="icon" aria-label="Messages"><MessageSquare /></Button>
        <Button variant="ghost" size="icon" aria-label="Notifications"><Bell /></Button>
        <Separator orientation="vertical" className="mx-2 h-6" />
        <Suspense
          fallback={
            <div className="flex items-center gap-3 p-1">
              <Skeleton className="size-9 rounded-full" />
              <Skeleton className="hidden h-8 w-32 md:block" />
            </div>
          }
        >
          <UserNav />
        </Suspense>
      </div>
    </header>
  );
}