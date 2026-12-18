/** components/layout/app-sidebar.tsx
 * Barre latérale de navigation pour l'application, utilisée dans le layout app/(app)/layout.tsx
*/
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarHeader,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarRail,
} from "@/components/ui/sidebar";
import { mainNav, supportNav, type NavItem } from "@/lib/navigation";


function NavGroup({ label, items }: { label: string; items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-xs uppercase tracking-wider">{label}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            {item.href ? (
              <SidebarMenuButton
                tooltip={item.title}
                isActive={pathname === item.href || pathname.startsWith(`${item.href}/`)}
                render={<Link href={item.href} />}
              >
                <item.icon />
                <span>{item.title}</span>
              </SidebarMenuButton>
            ) : (
              <SidebarMenuButton disabled tooltip={`${item.title} (bientôt)`} title="Bientôt disponible">
                <item.icon />
                <span>{item.title}</span>
              </SidebarMenuButton>
            )}
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-16 justify-center border-b">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/dashboard" />}>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary font-bold text-primary-foreground">
                P
              </span>
              <span className="font-semibold tracking-wide text-primary">PROPERTIO</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavGroup label="Général" items={mainNav} />
        <NavGroup label="Support" items={supportNav} />
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}