import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { createClient } from '@/utils/supabase/server';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'REST client app',
  description: 'REST client next app',
};

type Props = {
  children: ReactNode;
};

export default async function LocaleLayout({ children }: Props) {
  const supabase = await createClient();
  const locale = await getLocale();

  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    redirect(`/${locale}`);
  }

  return children;
}
