import { Paper, Typography } from '@mui/material';
import { getTranslations } from 'next-intl/server';

export default async function AnalyticsSection() {
  const t = await getTranslations('HistoryPage');
  return (
    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
      <Typography variant="h6">{t('analyticsTitle')}</Typography>
      <Typography variant="body2">{t('analyticsPlaceholder')}</Typography>
    </Paper>
  );
}
