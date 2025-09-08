import type { AuthError } from '@supabase/auth-js';

export type SignState = {
  error: AuthError | null;
};

export type AuthMode = 'signIn' | 'signUp';
