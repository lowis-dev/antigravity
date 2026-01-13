import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  /**
   * Server-side environment variables.
   * Only available in the Node.js environment.
   */
  server: {
    DATABASE_URL: z.string().url(),
    DIRECT_URL: z.string().url(), // ✅ Added for migrations
    AUTH_SECRET: z.string(),
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
    // ❌ REMOVED AUTH_DISCORD_ID & SECRET
  },

  /**
   * Client-side environment variables.
   * Must start with NEXT_PUBLIC_.
   */
  client: {
    // ✅ Add Supabase keys here
    NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string(),
  },

  /**
   * Runtime Environment Mapping.
   * You must manually map the process.env keys to the variables above.
   */
  runtimeEnv: {
    AUTH_SECRET: process.env.AUTH_SECRET,
    DATABASE_URL: process.env.DATABASE_URL,
    DIRECT_URL: process.env.DIRECT_URL,
    NODE_ENV: process.env.NODE_ENV,

    // ✅ Client-side mapping
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,

    // ❌ REMOVED AUTH_DISCORD_ID & SECRET mappings
  },

  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});