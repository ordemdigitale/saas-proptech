/** app/(auth)/login/page.tsx */
import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Connexion" };

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Bon retour 👋</h1>
        <p className="text-sm text-muted-foreground">Connectez-vous à votre espace.</p>
      </div>
      <LoginForm />
    </div>
  );
}