/** lib/auth-redirect.ts
 * Validation du paramètre `next` (redirection après connexion).
 * Empêche les redirections ouvertes : seuls les chemins internes sont acceptés.
*/
const BASE = "http://internal.invalid";
const AUTH_PAGES = /^\/(login|register)(\/|$)/;

export function safeNextPath(
  next: string | null | undefined,
  fallback: string = "/dashboard"
): string {
  if (!next || !next.startsWith("/")) return fallback;

  try {
    // Le parseur URL normalise les cas piégeux : "//evil.com", "/\evil.com",
    // "/\t/evil.com"... tous résolvent vers un autre hôte → rejetés ci-dessous.
    const url = new URL(next, BASE);
    if (url.origin !== BASE) return fallback;
    if (AUTH_PAGES.test(url.pathname)) return fallback; // évite les boucles
    return url.pathname + url.search;
  } catch {
    return fallback;
  }
}