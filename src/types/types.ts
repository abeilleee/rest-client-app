import type { Header } from '@/components/Client/HeadersEditor';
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

export type RequestHeader = Omit<Header, 'id'>;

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

export type AnalyticsData<T = unknown> = {
  url: string;
  method: HttpMethod;
  data?: T;
  headers?: Record<string, string>;
  status: number;
  duration: number;
  request_size: number;
  response_size: number;
  error: string | null;
  timestamp: string;
};
export type AnalyticsDataAuth<T> = { user_id: string } & AnalyticsData<T>;
export type AnalyticsTableData<T> = { id: string } & AnalyticsDataAuth<T>;

export type AnalyticsStats = {
  totalRequests: number;
  successRequests: number;
  clientErrorRequests: number;
  serverErrorRequests: number;
  successRate: number;
  clientErrorRate: number;
  serverErrorRate: number;

  avgDuration: number;
  minDuration: number;
  maxDuration: number;

  avgRequestSize: number;
  minRequestSize: number;
  maxRequestSize: number;

  avgResponseSize: number;
  minResponseSize: number;
  maxResponseSize: number;
};
