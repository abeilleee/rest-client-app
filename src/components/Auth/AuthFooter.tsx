import { Box, Typography, Link } from '@mui/material';
import { getTranslations, getLocale } from 'next-intl/server';
import type { AuthPageProps } from './';

export default async function AuthFooter({ mode }: AuthPageProps) {
  const locale = await getLocale();
  const t = await getTranslations('Auth.AuthFooter');

  return (
    <Box textAlign="center">
      {mode === 'signIn' ? (
        <Typography variant="body2">
          {t('noAccount')}{' '}
          <Link href={`/${locale}/signup`} underline="hover">
            {t('signUp')}
          </Link>
        </Typography>
      ) : (
        <Typography variant="body2">
          {t('haveAccount')}{' '}
          <Link href={`/${locale}/signin`} underline="hover">
            {t('signIn')}
          </Link>
        </Typography>
      )}
    </Box>
  );
}
