'use client';

import { FormatAlignLeft } from '@mui/icons-material';
import { Box, Button, Paper, Tab, Tabs, TextField, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { prettify } from '@/utils/prettify';
import { SPACE, TABS_LABEL } from './constants';

type BodyEditorProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function BodyEditor({ value, onChange }: BodyEditorProps) {
  const [tabValue, setTabValue] = useState(0);
  const t = useTranslations('ClientPage');

  const handlePrettify = () => {
    if (tabValue === 0) {
      const prettifiedJson = prettify(value, SPACE);
      if (prettifiedJson) onChange(prettifiedJson);
    }

    return;
  };

  const handleBodyChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(event.target.value);
  };

  return (
    <Paper variant="outlined">
      <Box display="flex" justifyContent="space-between" alignItems="center" p={2}>
        <Typography variant="h6">{t('bodyEditorTitle')}</Typography>
        {tabValue === 0 && (
          <Button startIcon={<FormatAlignLeft />} onClick={handlePrettify} variant="outlined" size="small">
            {t('prettify')}
          </Button>
        )}
      </Box>
      <Tabs
        value={tabValue}
        onChange={(_, idx: number) => {
          setTabValue(idx);
        }}
      >
        {TABS_LABEL.map((label, idx) => (
          <Tab key={idx} label={label} />
        ))}
      </Tabs>
      <Box p={2}>
        <TextField
          fullWidth
          multiline
          minRows={8}
          maxRows={12}
          value={value}
          onChange={handleBodyChange}
          placeholder={t('bodyPlaceholder')}
        />
      </Box>
    </Paper>
  );
}
