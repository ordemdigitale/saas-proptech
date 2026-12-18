/** drizzle.config.ts
 * 
*/
import { defineConfig } from "drizzle-kit";

process.loadEnvFile(".env.local"); // load env variables from .env.local file in Node v20.12+

export default defineConfig({
    schema: "./db/schema.ts",
    out: "./drizzle",
    dialect: "postgresql",
    dbCredentials: { url: process.env.DATABASE_URL! },
});