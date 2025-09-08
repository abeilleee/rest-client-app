'use client';

import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import { Box, Typography, Button } from '@mui/material';
import { useTranslations } from 'next-intl';

interface VariablesEmptyStateProps {
  onAdd?: () => void;
}

const VariablesEmptyState = ({ onAdd }: VariablesEmptyStateProps) => {
  const t = useTranslations('VariablesPage');

  return (
    <Box
      sx={{
        textAlign: 'center',
        py: 8,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <Inventory2OutlinedIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />

      <Typography variant="h6" sx={{ mb: 1 }}>
        {t('emptyTitle')}
      </Typography>
      <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary', maxWidth: 400 }}>
        {t('emptyMessage')}
      </Typography>
      <Button variant="contained" onClick={onAdd}>
        {t('emptyButton')}
      </Button>
    </Box>
  );
};

export default VariablesEmptyState;
