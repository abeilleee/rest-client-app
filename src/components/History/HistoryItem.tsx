'use client';

import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ReplayIcon from '@mui/icons-material/Replay';
import { ListItem, Typography, Chip, IconButton, Box, Stack, Tooltip, Snackbar, Alert } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import TransitionWrapper from '../Variables/TransitionWrapper';
import type { HistoryRequest } from './mockRequests';

const methodColors: Record<string, 'success' | 'primary' | 'warning' | 'error'> = {
  GET: 'success',
  POST: 'primary',
  PUT: 'warning',
  PATCH: 'warning',
  DELETE: 'error',
};

interface Props {
  request: HistoryRequest & {
    statusText?: string;
    requestSize?: number | null;
    responseSize?: number | null;
    error?: string | null;
  };
}

function truncateUrl(url: string, maxLength = 50) {
  if (url.length <= maxLength) return url;
  const start = url.slice(0, 30);
  const end = url.slice(-15);
  return `${start}...${end}`;
}

export default function HistoryItem({ request }: Props) {
  const t = useTranslations('HistoryPage');
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleCopy = () => {
    void navigator.clipboard.writeText(request.url);
    setSnackbarOpen(true);
  };

  const isTruncated = request.url.length > 50;

  return (
    <>
      <ListItem
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          py: 1,
          transition: 'background-color 0.2s',
          borderRadius: 1,
          '&:hover': {
            backgroundColor: (theme) => theme.palette.action.hover,
          },
          '@media (max-width:1100px)': {
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            textAlign: 'center',
            border: '1px solid #ddd',
            borderRadius: 2,
            p: 1,
          },
        }}
      >
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{
            flexGrow: 1,
            '@media (max-width:1100px)': {
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
              borderBottom: '1px solid #eee',
              pb: 1,
              mb: 1,
            },
          }}
        >
          <Box sx={{ minWidth: 75, '@media (max-width:1100px)': { width: '100%', pr: 0 } }}>
            <Chip
              label={request.method}
              color={methodColors[request.method]}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            />
          </Box>
          <Box sx={{ flexGrow: 1, minWidth: 0, textAlign: { xs: 'center', sm: 'left' } }}>
            {isTruncated ? (
              <Tooltip title={request.url}>
                <Typography sx={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {truncateUrl(request.url)}
                </Typography>
              </Tooltip>
            ) : (
              <Typography>{request.url}</Typography>
            )}
          </Box>
        </Stack>

        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{
            '@media (max-width:1100px)': {
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
              borderTop: '1px solid #eee',
              pt: 1,
            },
          }}
        >
          <Box
            sx={{
              width: 80,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              borderBottom: { xs: '1px solid #eee', sm: 'none' },
              pb: { xs: 1, sm: 0 },
              '@media (max-width:1100px)': { width: '75%' },
            }}
          >
            <Chip label={request.status} color={request.status < 400 ? 'success' : 'error'} sx={{ width: '100%' }} />
            <Typography variant="caption" sx={{ height: 18, textAlign: 'center' }}>
              {request.error === 'Not Found' ? 'Not Found' : (request.statusText ?? '')}
            </Typography>
          </Box>

          <Box
            sx={{
              width: 70,
              pb: { xs: 1, sm: 0 },
              borderBottom: { xs: '1px solid #eee', sm: 'none' },
              '@media (max-width:1100px)': { width: '100%' },
            }}
          >
            <Typography>
              {request.duration} {t('ms')}
            </Typography>
          </Box>

          <Box
            sx={{
              width: 180,
              pb: { xs: 1, sm: 0 },
              borderBottom: { xs: '1px solid #eee', sm: 'none' },
              '@media (max-width:1100px)': { width: '100%' },
            }}
          >
            <Typography>{new Date(request.timestamp).toLocaleString()}</Typography>
          </Box>

          <Box
            sx={{
              width: 100,
              pb: { xs: 1, sm: 0 },
              borderBottom: { xs: '1px solid #eee', sm: 'none' },
              '@media (max-width:1100px)': { width: '50%' },
            }}
          >
            <Chip
              label={`${t('req')} ${request.requestSize != null ? String(request.requestSize) : '-'}`}
              color="primary"
              size="small"
              sx={{ width: '100%' }}
            />
          </Box>

          <Box
            sx={{
              width: 100,
              pb: { xs: 1, sm: 0 },
              borderBottom: { xs: '1px solid #eee', sm: 'none' },
              '@media (max-width:1100px)': { width: '50%' },
            }}
          >
            <Chip
              label={`${t('res')} ${request.responseSize != null ? String(request.responseSize) : '-'}`}
              color="secondary"
              size="small"
              sx={{ width: '100%' }}
            />
          </Box>

          {request.error && request.error !== 'Not Found' && (
            <Box
              sx={{
                maxWidth: 150,
                pb: { xs: 1, sm: 0 },
                borderBottom: { xs: '1px solid #eee', sm: 'none' },
                '@media (max-width:1100px)': { width: '100%' },
              }}
            >
              <Typography
                color="error"
                sx={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: 'center' }}
              >
                {request.error}
              </Typography>
            </Box>
          )}

          <IconButton onClick={handleCopy} sx={{ '@media (max-width:1100px)': { alignSelf: 'center' } }}>
            <ContentCopyIcon />
          </IconButton>
          <IconButton sx={{ '@media (max-width:1100px)': { alignSelf: 'center' } }}>
            <ReplayIcon />
          </IconButton>
        </Stack>
      </ListItem>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={() => {
          setSnackbarOpen(false);
        }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        slots={{ transition: TransitionWrapper }}
      >
        <Alert severity="success" sx={{ width: '100%' }}>
          {t('urlCopied')}
        </Alert>
      </Snackbar>
    </>
  );
}
