'use client';

import { Box, Chip, Paper, Tab, Tabs, TextField, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { RESPONSE_TABS_LABEL, STATUS_CODE } from './constants';

type ResponseViewerProps = {
  data: unknown;
  status: number | undefined;
  msg: string;
};

export default function ResponseViewer({ data, status, msg }: ResponseViewerProps) {
  const [tabValue, setTabValue] = useState(0);
  const t = useTranslations('ClientPage');

  return (
    <Paper variant="outlined">
      <Box p={2} display="flex" alignItems="center" gap={2}>
        <Typography variant="h6">{t('response')}</Typography>
        {status && (
          <Chip
            label={`${status.toString()} ${msg}`}
            color={status >= STATUS_CODE.SUCCESS && status < STATUS_CODE.REDIRECT ? 'success' : 'error'}
          />
        )}
      </Box>
      <Tabs
        value={tabValue}
        onChange={(_, idx: number) => {
          setTabValue(idx);
        }}
      >
        {RESPONSE_TABS_LABEL.map((label, idx) => (
          <Tab key={idx} label={label} />
        ))}
      </Tabs>
      <Box p={2}>
        <TextField
          fullWidth
          multiline
          minRows={8}
          maxRows={12}
          value={data ? JSON.stringify(data) : t('noResponseMessage')}
          variant="filled"
          slotProps={{
            htmlInput: {
              readOnly: true,
              style: { fontFamily: 'monospace', fontSize: '0.8rem' },
            },
          }}
        />
      </Box>
    </Paper>
  );
}
