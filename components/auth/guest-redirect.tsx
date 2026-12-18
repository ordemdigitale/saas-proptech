/** components/auth/guest-redirect.tsx
 * 
*/
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

// Redirige vers le dashboard si une session valide existe. N'affiche rien.
export async function GuestRedirect() {
  if (await getSession()) redirect("/dashboard");
  return null;
}