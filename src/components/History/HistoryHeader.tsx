import { Typography, Stack } from '@mui/material';
import { getTranslations } from 'next-intl/server';

export default async function HistoryHeader() {
  const t = await getTranslations('HistoryPage');
  return (
    <Stack textAlign="center" gap={1}>
      <Typography component="h1" variant="h4">
        {t('headerTitle')}
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        {t('headerSubtitle')}
      </Typography>
    </Stack>
  );
}
