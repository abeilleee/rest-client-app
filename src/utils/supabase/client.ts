import { createBrowserClient } from '@supabase/ssr';
import { getSupabaseEnvVars } from './getSupabaseEnvVars';

export function createClient() {
  const { url, key } = getSupabaseEnvVars();
  return createBrowserClient(url, key);
}
