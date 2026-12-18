/** app/(auth)/register/page.tsx */
import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = { title: "Inscription" };

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Créer un compte</h1>
        <p className="text-sm text-muted-foreground">Commencez à gérer vos biens en quelques minutes.</p>
      </div>
      <RegisterForm />
    </div>
  );
}