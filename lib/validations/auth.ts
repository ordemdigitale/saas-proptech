/** lib/validation/auth.ts
 * 
*/
import { z } from "zod";

export const loginSchema = z.object({
    email: z.email("Adresse e-mail invalide"),
    password: z.string().min(1, "Le mot de passe est requis"),
});

export const registerSchema = z
    .object({
        name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
        email: z.email("Adresse e-mail invalide"),
        password: z.string().min(8, "Le mot de passe doit contenir au moins 8 caractères"),
        confirmPassword: z.string(),
    })
    .refine((d) => d.password === d.confirmPassword, {
        path: ["confirmPassword"],
        message: "Les mots de passe ne correspondent pas",
    });

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;