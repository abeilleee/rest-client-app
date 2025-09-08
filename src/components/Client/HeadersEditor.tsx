'use client';

import { DeleteOutlined } from '@mui/icons-material';
import { Box, Button, Grid, IconButton, Paper, TextField, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

export interface Header {
  id: string;
  key: string;
  value: string;
}

export type FieldType = 'key' | 'value';

type HeadersEditorsProps = {
  headers: Header[];
  onAddHeader: () => void;
  onUpdateHeader: (id: string, field: FieldType, value: string) => void;
  onDeleteHeader: (id: string) => void;
};

export default function HeadersEditor({ headers, onAddHeader, onUpdateHeader, onDeleteHeader }: HeadersEditorsProps) {
  const t = useTranslations('ClientPage');

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6"> {t('headersTitle')}</Typography>
        <Button variant="outlined" onClick={onAddHeader}>
          {t('addHeader')}
        </Button>
      </Box>
      <Grid
        container
        spacing={2}
        sx={{
          alignItems: 'center',
        }}
      >
        {headers.map((header, idx: number) => (
          <Fragment key={idx}>
            <Grid size={{ xs: 5 }} sx={{ flexGrow: 1 }}>
              <TextField
                fullWidth
                placeholder={t('key')}
                value={header.key}
                onChange={(e) => {
                  onUpdateHeader(header.id, 'key', e.target.value);
                }}
              />
            </Grid>
            <Grid size={{ xs: 5 }} sx={{ flexGrow: 1 }}>
              <TextField
                fullWidth
                placeholder={t('value')}
                value={header.value}
                onChange={(e) => {
                  onUpdateHeader(header.id, 'value', e.target.value);
                }}
              />
            </Grid>
            <Grid size={{ xs: 2 }} sx={{ width: 20, maxWidth: '100%', display: 'flex', justifyContent: 'center' }}>
              <IconButton
                onClick={() => {
                  onDeleteHeader(header.id);
                }}
                color="error"
              >
                <DeleteOutlined />
              </IconButton>
            </Grid>
          </Fragment>
        ))}
      </Grid>
    </Paper>
  );
}
