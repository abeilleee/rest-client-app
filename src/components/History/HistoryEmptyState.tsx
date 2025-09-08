'use client';

import HistoryEduIcon from '@mui/icons-material/HistoryEdu';
import { Box, Typography, Button } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function HistoryEmptyState() {
  const t = useTranslations('HistoryPage');

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 5,
        gap: 2,
        textAlign: 'center',
      }}
    >
      <HistoryEduIcon sx={{ fontSize: 60, color: 'text.secondary' }} />
      <Typography variant="h6">{t('emptyTitle')}</Typography>
      <Typography variant="body2" sx={{ mb: 2 }}>
        {t('emptyMessage')}
      </Typography>
      <Button variant="contained" component={Link} href={`/client`}>
        {t('emptyButton')}
      </Button>
    </Box>
  );
}
