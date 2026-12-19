/** lib/auth-client.ts
 - Client helper for better-auth
*/
import { createAuthClient } from "better-auth/react";

function getBaseUrl() {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  const envUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.BETTER_AUTH_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "");

  if (envUrl) {
    try {
      return new URL(envUrl).origin;
    } catch {
      // Fall through if an env var is malformed or redacted
    }
  }
  return "http://localhost:3000";
}

export const authClient = createAuthClient({
  baseURL: getBaseUrl(),
});