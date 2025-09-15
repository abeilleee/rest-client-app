import SearchOffIco from '@mui/icons-material/SearchOff';
import { Stack, Typography, Button } from '@mui/material';
import { getLocale, getTranslations } from 'next-intl/server';

export default async function HistoryEmptyState() {
  const t = await getTranslations('HistoryPage');
  const locale = await getLocale();

  return (
    <Stack textAlign="center" justifyContent="center" alignItems="center" gap={2} height="80%">
      <SearchOffIco sx={{ fontSize: 160, color: 'text.secondary' }} />
      <Typography component="h2" variant="h4">
        {t('emptyTitle')}
      </Typography>
      <Typography variant="h5" color="text.secondary">
        {t('emptyMessage')}
      </Typography>
      <Button variant="contained" href={`/${locale}/client`}>
        {t('emptyButton')}
      </Button>
    </Stack>
  );
}
