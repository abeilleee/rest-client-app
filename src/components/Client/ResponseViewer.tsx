'use client';

import { Box, Chip, Paper, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import RocketLoader from '@/components/RocketLoader';
import { STATUS_CODE } from './constants';
import ResponseEditor from './ResponseEditor';
import type { RestResponse } from '@/types';

type ResponseViewerProps = {
  data: RestResponse | null;
  status: number | undefined;
  msg: string;
  loading: boolean;
};

export default function ResponseViewer({ data, status, msg, loading }: ResponseViewerProps) {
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
      <Box sx={{ height: 400, overflow: 'hidden' }}>
        {loading ? <RocketLoader /> : <ResponseEditor data={data?.data} />}
      </Box>
    </Paper>
  );
}
