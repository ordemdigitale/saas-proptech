/** components/layout/user-nav.tsx
 * Barre de navigation utilisateur, utilisée dans le layout app/(app)/layout.tsx 
*/
import { getSession } from "@/lib/session";
import { UserMenu } from "./user-menu";

export async function UserNav() {
  const data = await getSession();
  if (!data) return null;

  const { user } = data;
  return <UserMenu name={user.name} email={user.email} image={user.image ?? null} />;
}