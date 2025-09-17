'use server';

import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { clearAnalytics } from '@/utils/supabase/analytics';
import { createClient } from '@/utils/supabase/server';
import type { ActionState, AuthMode } from '@/types/types';

async function handleAuth(mode: AuthMode, _prevState: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await createClient();

  const credentials = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  };

  const authMethods = {
    signIn: supabase.auth.signInWithPassword.bind(supabase.auth),
    signUp: supabase.auth.signUp.bind(supabase.auth),
  };

  const { error } = await authMethods[mode](credentials);

  if (error) {
    return { errorMessage: error.message };
  }

  const locale = await getLocale();
  revalidatePath('/', 'layout');
  revalidatePath(`/${locale}`, 'layout');

  return { errorMessage: null };
}

export async function signIn(prevState: ActionState, formData: FormData) {
  return handleAuth('signIn', prevState, formData);
}

export async function signUp(prevState: ActionState, formData: FormData) {
  return handleAuth('signUp', prevState, formData);
}

export async function signOut(): Promise<ActionState> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { error } = await supabase.auth.signOut();
    if (error) return { errorMessage: error.message };
  }

  const locale = await getLocale();
  revalidatePath('/', 'layout');
  revalidatePath(`/${locale}`, 'layout');

  return { errorMessage: null };
}

export async function clearAnalyticsAction(): Promise<ActionState> {
  try {
    await clearAnalytics();
    const locale = await getLocale();
    revalidatePath('/', 'layout');
    revalidatePath(`/${locale}`, 'layout');

    return { errorMessage: null };
  } catch (error) {
    if (error instanceof Error) return { errorMessage: error.message };
    return { errorMessage: 'Failed to clear analytics' };
  }
}
