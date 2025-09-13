import type { AuthError } from '@supabase/auth-js';

export type SignState = {
  error: AuthError | null;
};

export type AuthMode = 'signIn' | 'signUp';

export type Variable = {
  key: string;
  value: string;
};

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS';

export type RestRequest<T = unknown> = {
  url: string;
  method: HttpMethod;
  headers?: Record<string, string>;
  body?: T;
};

export type RestResponse<T = unknown> = {
  duration: number;
  status: number;
  statusText: string;
  data: T | null;
  headers?: Record<string, string>;
  error?: string;
};
