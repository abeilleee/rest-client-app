import { Typography, Box } from '@mui/material';
import { getTranslations } from 'next-intl/server';

export default async function HistoryHeader() {
  const t = await getTranslations('HistoryPage');
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: 1,
      }}
    >
      <Typography variant="h4" component="h1" sx={{ fontWeight: 600, mb: 1 }}>
        {t('headerTitle')}
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ maxWidth: 400 }}>
        {t('headerSubtitle')}
      </Typography>
    </Box>
  );
}
