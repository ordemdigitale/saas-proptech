/** components/auth/register-form.tsx */
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { authClient } from "@/lib/auth-client";
import { registerSchema, type RegisterValues } from "@/lib/validations/auth";

const fields = [
    { name: "name", label: "Nom complet", type: "text", autoComplete: "name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
    { name: "password", label: "Mot de passe", type: "password", autoComplete: "new-password" },
    { name: "confirmPassword", label: "Confirmer le mot de passe", type: "password", autoComplete: "new-password" },
] as const;

export function RegisterForm() {
    const router = useRouter();
    const [serverError, setServerError] = useState<string | null>(null);

    const form = useForm<RegisterValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
    });

    async function onSubmit({ name, email, password }: RegisterValues) {
        setServerError(null);
        const { error } = await authClient.signUp.email({ name, email, password });
        if (error) {
            setServerError(
                error.code?.startsWith("USER_ALREADY_EXISTS")
                ? "Un compte existe déjà avec cet email."
                : "Impossible de créer le compte. Réessayez."
            );
            return;
        }
        // Better Auth connecte automatiquement l'utilisateur après l'inscription
        router.push("/dashboard");
        router.refresh();
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
            <FieldGroup>
                {fields.map((f) => (
                    <Controller
                        key={f.name}
                        name={f.name}
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={f.name}>{f.label}</FieldLabel>
                                <Input
                                    {...field}
                                    id={f.name}
                                    type={f.type}
                                    autoComplete={f.autoComplete}
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />
                ))}
            </FieldGroup>

            {serverError && <p role="alert" className="text-sm text-destructive">{serverError}</p>}

            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Création..." : "Créer mon compte"}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
                Déjà inscrit ?{" "}
                <Link href="/login" className="font-medium text-primary hover:underline">
                    Se connecter
                </Link>
            </p>
        </form>
    );
}