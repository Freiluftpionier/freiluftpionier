import { createClient } from '@supabase/supabase-js';

export const hasPublicSupabaseConfig = Boolean(
  import.meta.env.PUBLIC_SUPABASE_URL && import.meta.env.PUBLIC_SUPABASE_ANON_KEY,
);

let browserClient: ReturnType<typeof createClient> | null = null;

export function getSupabaseBrowserClient() {
  if (!hasPublicSupabaseConfig) {
    return null;
  }

  if (!browserClient) {
    browserClient = createClient(
      import.meta.env.PUBLIC_SUPABASE_URL,
      import.meta.env.PUBLIC_SUPABASE_ANON_KEY,
    );
  }

  return browserClient;
}
