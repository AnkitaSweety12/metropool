import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const portSchema = (min: number, max: number) =>
  z.string()
    .regex(/^\d+$/, "Must be a valid integer")
    .transform(Number)
    .pipe(z.number().int().min(min).max(max));

const envSchema = z.object({
  // Application
  NODE_ENV: z.enum([
    "development",
    "test",
    "production"
  ]).default("development"),

  PORT: portSchema(1, 65535).default(3000),

  // Database
  DB_HOST: z.string().min(1),
  DB_PORT: portSchema(1, 65535),
  DB_NAME: z.string().min(1),

  // Application Credentials
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string().min(1),

  // Migration Credentials
  DB_MIGRATION_USER: z.string().min(1),
  DB_MIGRATION_PASSWORD: z.string().min(1),

  // Connection Pool
  DB_POOL_MAX: portSchema(1, 100),
  DB_POOL_MIN: portSchema(0, 100),
  DB_POOL_IDLE: portSchema(0, 3600000),
  DB_POOL_ACQUIRE: portSchema(1, 3600000),

  // Authentication
  JWT_SECRET: z.string().min(32),
  ACCESS_TOKEN_EXPIRY: z.string().min(1),
  REFRESH_TOKEN_EXPIRY: z.string().min(1),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(
    "Invalid environment configuration:",
    z.treeifyError(parsedEnv.error)
  );

  throw new Error("Environment validation failed");
}

if (parsedEnv.data.DB_POOL_MIN > parsedEnv.data.DB_POOL_MAX) {
  throw new Error(
    "DB_POOL_MIN cannot exceed DB_POOL_MAX"
  );
}

export const env = parsedEnv.data;