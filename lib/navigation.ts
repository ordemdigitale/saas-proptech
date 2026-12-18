/** lib/navigation.ts
 * Navigation de l'application
*/
import type { Route } from "next"; // retire cet import et utilise `string` si tu n'as pas activé typedRoutes
import {
  Building2, ChartPie, CreditCard, DoorOpen, FileText, FolderOpen,
  LayoutDashboard, LifeBuoy, MessageSquare, Settings, Users, Wrench,
  type LucideIcon,
} from "lucide-react";

export type NavItem = { title: string; icon: LucideIcon; href?: Route }; // pas de href = bientôt

export const mainNav: NavItem[] = [
  { title: "Tableau de bord", href: "/dashboard", icon: LayoutDashboard },
  { title: "Biens", href: "/properties", icon: Building2 },
  { title: "Locataires", href: "/tenants", icon: Users },
  { title: "Baux", icon: FileText },
  { title: "Paiements", icon: CreditCard },
  { title: "Vacances locatives", icon: DoorOpen },
  { title: "Maintenance", icon: Wrench },
  { title: "Documents", icon: FolderOpen },
  { title: "Rapports", icon: ChartPie },
  { title: "Messages", icon: MessageSquare },
];

export const supportNav: NavItem[] = [
  { title: "Aide & support", icon: LifeBuoy },
  { title: "Paramètres", icon: Settings },
];