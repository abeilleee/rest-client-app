'use server';

import { getCurrentUser } from './authUtils';
import { createClient } from './server';
import type { AnalyticsData, AnalyticsTableData } from '@/types/types';

export async function sendAnalytics(data: AnalyticsData) {
  const supabase = await createClient();
  const user = await getCurrentUser();
  const user_id = user.id;

  const { error } = await supabase.from('analytics').insert([{ ...data, user_id }]);

  if (error) {
    throw new Error(`Failed to send analytics: ${error.message}`);
  }
}

export async function getAnalytics(): Promise<AnalyticsTableData<string>[]> {
  const supabase = await createClient();
  const user = await getCurrentUser();
  const { data, error } = await supabase
    .from('analytics')
    .select('*')
    .eq('user_id', user.id)
    .order('timestamp', { ascending: false })
    .limit(1000);

  if (error) {
    throw new Error(`Failed to fetch analytics: ${error.message}`);
  }

  return data as AnalyticsTableData<string>[];
}

export async function clearAnalytics() {
  const supabase = await createClient();
  const user = await getCurrentUser();

  const { error } = await supabase.from('analytics').delete().eq('user_id', user.id);

  if (error) {
    throw new Error(`Failed to clear analytics: ${error.message}`);
  }
}
