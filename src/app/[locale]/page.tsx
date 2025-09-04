'use client';

import { Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';

export default function Home() {
  const t = useTranslations('HomePage');

  return (
    <Stack>
      <Typography component="h1" variant="h1" align="center">
        {t('title')}
      </Typography>
    </Stack>
  );
}
