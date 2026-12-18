/** db/index.ts
 * This file is used to create a connection to the database using the Drizzle ORM and the pg library.
 * It exports a `db` object that can be used to interact with the database.
*/
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg"; // pg supports transactions
import * as schema from "./schema";

// Réutilise le pool de connexions en dev (évite les connexions multiples au hot reload)
const globalForDb = globalThis as unknown as { pool?: Pool };
const pool = globalForDb.pool ?? new Pool({ connectionString: process.env.DATABASE_URL });
if (process.env.NODE_ENV !== "production") globalForDb.pool = pool;

export const db = drizzle(pool, { schema });