/** lib/auth.ts
 * Better auth configuration with Drizzle ORM
*/
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js"
import { db } from "@/db";
import * as schema from "@/db/schema";

export const auth = betterAuth({
    database: drizzleAdapter(db, { provider: "pg", schema }),
    emailAndPassword: {
        enabled: true,
        minPasswordLength: 8,
        // MVP: no email verification, so the user is signed in right after registration.
        // Before production: set to true, provide `sendVerificationEmail`, and adapt
        // RegisterForm (no session is created on sign-up → show a "check your email" screen).
        requireEmailVerification: false,
    },
    // TODO before production: trustedOrigins (prod + preview URLs), rate limit storage,
    // and optionally session.cookieCache to save a Neon round-trip per getSession().
    plugins: [nextCookies()], // always last
});

export type Session = typeof auth.$Infer.Session;