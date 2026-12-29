import { z } from "zod";

/**
 * Safe, non-secret integration flags that may be serialized from Server Components
 * or returned from an authenticated settings API route.
 * Never add secret values or credentials to this object.
 */
export type StorageMode = "supabase" | "local" | "unconfigured";

export interface IntegrationStatus {
  isDatabaseConfigured: boolean;
  isDirectDatabaseConfigured: boolean;
  isAuthConfigured: boolean;
  isEncryptionConfigured: boolean;
  isSupabaseStorageConfigured: boolean;
  isLocalStorageEnabled: boolean;
  storageProvider: StorageMode;
  storageBucket: string;
  isAzureOpenAiConfigured: boolean;
  isEmailConfigured: boolean;
  isAdzunaConfigured: boolean;
  isGreenhouseConfigured: boolean;
  isLeverConfigured: boolean;
  isRedisConfigured: boolean;
  isRazorpayConfigured: boolean;
  isRazorpayPlansConfigured: boolean;
}

const optionalString = z
  .string()
  .optional()
  .transform((val) => {
    const trimmed = val?.trim();
    return trimmed && trimmed.length > 0 ? trimmed : undefined;
  });

const optionalUrl = z
  .string()
  .optional()
  .transform((val) => {
    const trimmed = val?.trim();
    if (!trimmed) return undefined;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return undefined;
      }
      return trimmed;
    } catch {
      return undefined;
    }
  });

const ServerEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXT_PUBLIC_APP_URL: optionalUrl,

  // Database (Prisma ORM + PostgreSQL / Supabase Postgres)
  DATABASE_URL: optionalString,
  DIRECT_URL: optionalString,

  // Auth & Encryption
  AUTH_SECRET: optionalString,
  ENCRYPTION_KEY: optionalString,

  // Object Storage (Supabase private bucket or explicit local dev fallback)
  STORAGE_PROVIDER: z
    .enum(["supabase", "local"])
    .optional()
    .catch(undefined),
  SUPABASE_URL: optionalUrl,
  NEXT_PUBLIC_SUPABASE_URL: optionalUrl,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: optionalString,
  SUPABASE_SERVICE_ROLE_KEY: optionalString,
  SUPABASE_STORAGE_BUCKET: optionalString,

  // AI — Azure OpenAI
  AZURE_OPENAI_ENDPOINT: optionalUrl,
  AZURE_OPENAI_API_KEY: optionalString,
  AZURE_OPENAI_DEPLOYMENT: optionalString,
  AZURE_OPENAI_API_VERSION: optionalString,

  // Email — Resend
  RESEND_API_KEY: optionalString,
  EMAIL_FROM: optionalString,

  // Job Discovery Adapters
  ADZUNA_APP_ID: optionalString,
  ADZUNA_APP_KEY: optionalString,
  GREENHOUSE_BOARDS: optionalString,
  LEVER_BOARDS: optionalString,

  // Queue / Rate Limiting
  REDIS_URL: optionalString,

  // Billing — Razorpay
  RAZORPAY_KEY_ID: optionalString,
  RAZORPAY_KEY_SECRET: optionalString,
  RAZORPAY_WEBHOOK_SECRET: optionalString,
  RAZORPAY_PRO_PLAN_ID: optionalString,
  RAZORPAY_PREMIUM_PLAN_ID: optionalString,
});

export type ServerEnv = z.infer<typeof ServerEnvSchema>;

function assertServerSide(): void {
  if (typeof window !== "undefined") {
    throw new Error(
      "config/env.ts server helpers cannot be executed in the browser."
    );
  }
}

/**
 * Parses and returns validated server environment variables.
 * Uses safe fallback defaults so builds do not crash when optional integrations
 * are awaiting configuration.
 */
export function getServerEnv(): ServerEnv {
  assertServerSide();
  const parsed = ServerEnvSchema.safeParse({
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    DATABASE_URL: process.env.DATABASE_URL,
    DIRECT_URL: process.env.DIRECT_URL,
    AUTH_SECRET: process.env.AUTH_SECRET,
    ENCRYPTION_KEY: process.env.ENCRYPTION_KEY,
    STORAGE_PROVIDER: process.env.STORAGE_PROVIDER,
    SUPABASE_URL: process.env.SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    SUPABASE_STORAGE_BUCKET: process.env.SUPABASE_STORAGE_BUCKET,
    AZURE_OPENAI_ENDPOINT: process.env.AZURE_OPENAI_ENDPOINT,
    AZURE_OPENAI_API_KEY: process.env.AZURE_OPENAI_API_KEY,
    AZURE_OPENAI_DEPLOYMENT: process.env.AZURE_OPENAI_DEPLOYMENT,
    AZURE_OPENAI_API_VERSION: process.env.AZURE_OPENAI_API_VERSION,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    EMAIL_FROM: process.env.EMAIL_FROM,
    ADZUNA_APP_ID: process.env.ADZUNA_APP_ID,
    ADZUNA_APP_KEY: process.env.ADZUNA_APP_KEY,
    GREENHOUSE_BOARDS: process.env.GREENHOUSE_BOARDS,
    LEVER_BOARDS: process.env.LEVER_BOARDS,
    REDIS_URL: process.env.REDIS_URL,
    RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID,
    RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET,
    RAZORPAY_WEBHOOK_SECRET: process.env.RAZORPAY_WEBHOOK_SECRET,
    RAZORPAY_PRO_PLAN_ID: process.env.RAZORPAY_PRO_PLAN_ID,
    RAZORPAY_PREMIUM_PLAN_ID: process.env.RAZORPAY_PREMIUM_PLAN_ID,
  });

  if (!parsed.success) {
    return {
      NODE_ENV: "development",
      NEXT_PUBLIC_APP_URL: undefined,
      DATABASE_URL: undefined,
      DIRECT_URL: undefined,
      AUTH_SECRET: undefined,
      ENCRYPTION_KEY: undefined,
      STORAGE_PROVIDER: undefined,
      SUPABASE_URL: undefined,
      NEXT_PUBLIC_SUPABASE_URL: undefined,
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: undefined,
      SUPABASE_SERVICE_ROLE_KEY: undefined,
      SUPABASE_STORAGE_BUCKET: undefined,
      AZURE_OPENAI_ENDPOINT: undefined,
      AZURE_OPENAI_API_KEY: undefined,
      AZURE_OPENAI_DEPLOYMENT: undefined,
      AZURE_OPENAI_API_VERSION: undefined,
      RESEND_API_KEY: undefined,
      EMAIL_FROM: undefined,
      ADZUNA_APP_ID: undefined,
      ADZUNA_APP_KEY: undefined,
      GREENHOUSE_BOARDS: undefined,
      LEVER_BOARDS: undefined,
      REDIS_URL: undefined,
      RAZORPAY_KEY_ID: undefined,
      RAZORPAY_KEY_SECRET: undefined,
      RAZORPAY_WEBHOOK_SECRET: undefined,
      RAZORPAY_PRO_PLAN_ID: undefined,
      RAZORPAY_PREMIUM_PLAN_ID: undefined,
    };
  }

  return parsed.data;
}

/**
 * Safe public URL resolver usable in server routes and auth callbacks.
 */
export function getAppUrl(): string {
  const raw = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (raw) {
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return raw.replace(/\/+$/, "");
      }
    } catch {
      // fall through to default
    }
  }
  return "http://localhost:3000";
}

/**
 * Returns strictly boolean flags (and non-secret storage mode/bucket name)
 * describing which external integrations are configured at runtime.
 */
export function getIntegrationStatus(): IntegrationStatus {
  const env = getServerEnv();

  const resolvedSupabaseUrl = env.SUPABASE_URL ?? env.NEXT_PUBLIC_SUPABASE_URL;
  const isSupabaseStorageConfigured = Boolean(
    resolvedSupabaseUrl && env.SUPABASE_SERVICE_ROLE_KEY
  );
  const isLocalStorageEnabled = env.STORAGE_PROVIDER === "local";

  let storageProvider: StorageMode = "unconfigured";
  if (env.STORAGE_PROVIDER === "local") {
    storageProvider = "local";
  } else if (isSupabaseStorageConfigured) {
    storageProvider = "supabase";
  }

  return {
    isDatabaseConfigured: Boolean(env.DATABASE_URL),
    isDirectDatabaseConfigured: Boolean(env.DIRECT_URL),
    isAuthConfigured: Boolean(env.AUTH_SECRET && env.AUTH_SECRET.length >= 16),
    isEncryptionConfigured: Boolean(
      env.ENCRYPTION_KEY && env.ENCRYPTION_KEY.length >= 16
    ),
    isSupabaseStorageConfigured,
    isLocalStorageEnabled,
    storageProvider,
    storageBucket: env.SUPABASE_STORAGE_BUCKET ?? "resumes",
    isAzureOpenAiConfigured: Boolean(
      env.AZURE_OPENAI_ENDPOINT &&
        env.AZURE_OPENAI_API_KEY &&
        env.AZURE_OPENAI_DEPLOYMENT
    ),
    isEmailConfigured: Boolean(env.RESEND_API_KEY && env.EMAIL_FROM),
    isAdzunaConfigured: Boolean(env.ADZUNA_APP_ID && env.ADZUNA_APP_KEY),
    isGreenhouseConfigured: Boolean(env.GREENHOUSE_BOARDS),
    isLeverConfigured: Boolean(env.LEVER_BOARDS),
    isRedisConfigured: Boolean(env.REDIS_URL),
    isRazorpayConfigured: Boolean(
      env.RAZORPAY_KEY_ID &&
        env.RAZORPAY_KEY_SECRET &&
        env.RAZORPAY_WEBHOOK_SECRET
    ),
    isRazorpayPlansConfigured: Boolean(
      env.RAZORPAY_PRO_PLAN_ID && env.RAZORPAY_PREMIUM_PLAN_ID
    ),
  };
}

/**
 * Helper to parse comma-separated board slug env vars (e.g. GREENHOUSE_BOARDS).
 */
export function parseCsvList(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}
