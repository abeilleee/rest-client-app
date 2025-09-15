import { createClient } from './server';
import type { User } from '@supabase/supabase-js';

export async function getCurrentUser(): Promise<User> {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error(`User not logged in: ${userError?.message || ''}`);
  }

  return user;
}
