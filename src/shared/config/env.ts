// src/shared/config/env.ts
// Typed accessor for Vite env variables.

export const env = {
  SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL as string,
  SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY as string,
  API_URL: import.meta.env.VITE_API_URL as string,
  ENABLE_MOCKING: import.meta.env.VITE_ENABLE_MOCKING === 'true',
} as const
