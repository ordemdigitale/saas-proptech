/** proxy.ts
 * Protection des routes
 * Contrôle optimiste (présence du cookie): la vraie vérification de session
 * se fait côté serveur (layout + fonctions d'accès aux données).
*/
import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export function proxy(request: NextRequest) {
  if (!getSessionCookie(request)) {
    const { pathname, search } = request.nextUrl;
    const loginUrl = new URL("/login", request.url);
    // On conserve la query string (ex. /properties?page=2).
    // La valeur est validée à la lecture, voir lib/auth-redirect.ts
    loginUrl.searchParams.set("next", pathname + search);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/properties/:path*", "/tenants/:path*"],
};