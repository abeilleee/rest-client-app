import HomeIcon from '@mui/icons-material/Home';
import { Button, Container, Typography, Paper } from '@mui/material';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found | REST client app',
  description: 'The requested page doesn’t exist',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundPage() {
  const t = useTranslations('NotFoundPage');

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
      <Paper
        elevation={6}
        sx={{
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 3,
          textAlign: 'center',
          width: '100%',
          maxWidth: 480,
        }}
      >
        <Typography variant="h1" component="h1" sx={{ fontSize: '4rem', fontWeight: 700 }}>
          {t('title')}
        </Typography>

        <Typography variant="h4" component="h2">
          {t('message')}
        </Typography>

        <Typography variant="body1" color="text.secondary">
          {t('description')}
        </Typography>

        <Button component={Link} href="/" variant="contained" startIcon={<HomeIcon />} size="large">
          {t('returnHome')}
        </Button>
      </Paper>
    </Container>
  );
}
