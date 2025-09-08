'use client';

import { Container, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';

export default function Home() {
  const t = useTranslations('HomePage');

  return (
    <Container
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        p: 2,
      }}
    >
      <Typography component="h1" variant="h1" align="center" padding={2}>
        {t('title')}
      </Typography>
    </Container>
  );
}
