import { ThemeProvider } from '@mui/material/styles';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { Roboto } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Footer from '@/components/Footer/Footer';
import Header from '@/components/Header';
import { routing } from '@/i18n/routing';
import NotistackProvider from '@/providers/NotistackProvider';
import { VariablesProvider } from '@/providers/VariablesProvider';
import theme from '@/theme';
import { createClient } from '@/utils/supabase/server';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  title: 'REST client app',
  description: 'REST client next app',
};

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const isAuth = !!data.user;

  return (
    <html className={roboto.variable}>
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <NextIntlClientProvider>
              <NotistackProvider>
                <VariablesProvider>
                  <Header isAuth={isAuth} />
                  {children}
                  <Footer />
                </VariablesProvider>
              </NotistackProvider>
            </NextIntlClientProvider>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
