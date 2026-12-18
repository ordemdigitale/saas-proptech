/** app/api/auth/[..all]/route.ts
 * Route handler for all auth requests.
*/
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);