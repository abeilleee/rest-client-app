'use client';

import ErrorIcon from '@mui/icons-material/ErrorOutline';
import HomeIcon from '@mui/icons-material/Home';
import { Container, Typography, Alert, Button, Paper, Chip } from '@mui/material';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';

export default function ErrorPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const t = useTranslations('ErrorPage');
  const errorMessage = searchParams.get('message');
  const errorCode = searchParams.get('code');

  return (
    <Container
      maxWidth="sm"
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
          textAlign: 'center',
          width: '100%',
          maxWidth: 480,
        }}
      >
        <ErrorIcon sx={{ fontSize: 64, color: 'error.main' }} />

        <Typography variant="h4" color="error">
          {t('title')}
        </Typography>
        {errorCode && <Chip label={`${t('errorCode')}: ${errorCode}`} color="error" variant="outlined" size="small" />}
        {errorMessage && (
          <Alert severity="error" sx={{ width: '100%' }}>
            {decodeURIComponent(errorMessage)}
          </Alert>
        )}

        <Button
          size="large"
          variant="contained"
          startIcon={<HomeIcon />}
          onClick={() => {
            router.push('/');
          }}
        >
          {t('goHome')}
        </Button>
      </Paper>
    </Container>
  );
}
