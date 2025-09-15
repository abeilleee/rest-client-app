import { Button, Container, Stack, Typography } from '@mui/material';
import { getLocale, getTranslations } from 'next-intl/server';
import AboutUs from '@/components/About';
import { createClient } from '@/utils/supabase/server';
import enTeam from '../../../messages/en.json';
import ruTeam from '../../../messages/ru.json';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Welcome | REST Client App',
  description: 'Welcome to REST Client App! Manage, send, and test your HTTP requests with ease.',
  robots: {
    index: true,
    follow: true,
  },
};

export default async function Home() {
  const locale = await getLocale();
  const t = await getTranslations('HomePage');

  const teamData = locale === 'ru' ? ruTeam.Team.members : enTeam.Team.members;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAuth = !!user;
  const name = user?.email?.split('@')[0];

  const buttons = isAuth
    ? [
        { label: t('client'), href: `/${locale}/client` },
        { label: t('history'), href: `/${locale}/history` },
        { label: t('variables'), href: `/${locale}/variables` },
      ]
    : [
        { label: t('signIn'), href: `/${locale}/signin` },
        { label: t('signUp'), href: `/${locale}/signup` },
      ];

  return (
    <Container
      maxWidth="xl"
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'start',
        flex: 1,
        p: 2,
      }}
    >
      <Stack gap={2} alignItems="center">
        <Typography component="h2" variant="h2" align="center" padding={2}>
          {isAuth && name ? `${t('welcomeBack')}, ${name}` : t('welcome')}
        </Typography>
        <Stack direction="row" gap={6} alignItems="center" justifyContent="center">
          {buttons.map(({ label, href }) => (
            <Button key={href} size="large" variant="contained" href={href}>
              {label}
            </Button>
          ))}
        </Stack>
        <AboutUs members={teamData} />
      </Stack>
    </Container>
  );
}
