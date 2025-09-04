import HomeIcon from '@mui/icons-material/Home';
import { Button, Container, Typography, Box } from '@mui/material';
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
      component="main"
      maxWidth="sm"
      sx={{
        flex: 1,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 2,
          pt: 8,
        }}
      >
        <Typography variant="h1" component="h1" sx={{ fontSize: '4rem', fontWeight: 700 }}>
          {t('title')}
        </Typography>
        <Typography variant="h4" component="h2" gutterBottom>
          {t('message')}
        </Typography>
        <Typography variant="body1" component="p" color="text.secondary">
          {t('description')}
        </Typography>
        <Button component={Link} href="/" variant="contained" startIcon={<HomeIcon />} size="large" sx={{ mt: 3 }}>
          {t('returnHome')}
        </Button>
      </Box>
    </Container>
  );
}
