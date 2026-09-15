import { createBrowserClient } from "@supabase/ssr";
import { createClient as createBaseClient } from "@supabase/supabase-js";

// Read Supabase environment variables (supporting both Vite VITE_ and Next.js NEXT_PUBLIC_ prefixes)
const supabaseUrl =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ||
  (import.meta.env.NEXT_PUBLIC_SUPABASE_URL as string | undefined) ||
  "https://placeholder-project.supabase.co";

const supabaseKey =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
  (import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ||
  "placeholder-anon-key";

// Check if credentials are properly configured
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    !supabaseUrl.includes("placeholder-project") &&
    supabaseKey &&
    !supabaseKey.includes("placeholder-anon-key"),
);

// SSR-safe client initialization using @supabase/ssr createBrowserClient when in browser environment
export const supabase =
  typeof window !== "undefined"
    ? createBrowserClient(supabaseUrl, supabaseKey)
    : createBaseClient(supabaseUrl, supabaseKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      });
