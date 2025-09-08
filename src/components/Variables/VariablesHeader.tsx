'use client';

import { Box, Typography, Button } from '@mui/material';
import { useTranslations } from 'next-intl';

const VariablesHeader = ({ onAdd }: { onAdd?: () => void }) => {
  const t = useTranslations('VariablesPage');

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
      <Box>
        <Typography variant="h4">{t('headerTitle')}</Typography>
        <Typography variant="subtitle1" color="text.secondary">
          {t('headerSubtitle')}
        </Typography>
      </Box>
      <Button variant="contained" onClick={onAdd}>
        {t('addButton')}
      </Button>
    </Box>
  );
};

export default VariablesHeader;
