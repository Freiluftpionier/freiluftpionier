import { createClient } from '@supabase/supabase-js';

export function getSupabaseServerClient(useServiceRole = false) {
  const url = import.meta.env.PUBLIC_SUPABASE_URL;
  const key = useServiceRole
    ? import.meta.env.SUPABASE_SERVICE_ROLE_KEY
    : import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return null;
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
