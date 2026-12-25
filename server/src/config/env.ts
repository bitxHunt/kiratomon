import { config } from "dotenv";
import { z } from "zod";

config({ path: `.env.${process.env.NODE_ENV ?? "development"}`, quiet: true });

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().min(1).default(4000),
  FRONTEND_URL: z.url().default("http://localhost:5173"),
});

export const env = envSchema.parse(process.env);
