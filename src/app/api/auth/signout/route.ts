import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { getLocale } from 'next-intl/server';
import { createClient } from '@/utils/supabase/server';
import type { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const locale = await getLocale();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    await supabase.auth.signOut();
  }

  revalidatePath('/', 'layout');
  revalidatePath(`/${locale}`, 'layout');

  return NextResponse.redirect(new URL(`/${locale}/signin`, req.url), {
    status: 302,
  });
}
