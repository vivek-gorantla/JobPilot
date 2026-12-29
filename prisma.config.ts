import { defineConfig } from "prisma/config";

// Load .env cleanly using Node.js 24 built-in loader (no extra dotenv dependency)
try {
  process.loadEnvFile(".env");
} catch {
  // .env may not exist in CI or production where env vars are injected
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Prefer direct connection (port 5432) for Prisma migrations on Supabase;
    // fall back to pooled DATABASE_URL when DIRECT_URL is omitted.
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? "",
  },
});
