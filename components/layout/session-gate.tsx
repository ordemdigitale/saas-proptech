// components/layout/session-gate.tsx
import { requireSession } from "@/lib/session";

// Bloque le rendu des enfants tant que la session n'est pas vérifiée.
export async function SessionGate({ children }: { children: React.ReactNode }) {
  await requireSession();
  return <>{children}</>;
}