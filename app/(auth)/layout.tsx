/** app/(auth)/layout.tsx
 * Layout pour les pages d'authentification (login, register, forgot-password)
*/
import { Suspense } from "react";
import { Building2 } from "lucide-react";
import { GuestRedirect } from "@/components/auth/guest-redirect";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col p-6 md:p-10">
        <div className="flex items-center gap-2 font-semibold text-primary">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Building2 className="size-4" />
          </span>
          Propertio
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">
            <Suspense fallback={null}>
              <GuestRedirect />
            </Suspense>
            {children}
          </div>
        </div>
      </div>
      <div className="relative hidden bg-gradient-to-br from-primary to-primary/60 lg:block">
        <div className="absolute inset-x-10 bottom-10 text-primary-foreground">
          <p className="text-2xl font-semibold leading-snug">
            Gérez vos biens, locataires et loyers depuis un seul endroit.
          </p>
        </div>
      </div>
    </div>
  );
}