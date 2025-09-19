import { Box, Chip } from '@mui/material';
import { getLocale, getTranslations } from 'next-intl/server';
import { getFormatedDate } from '@/utils/dateFormate';
import { buildUrl } from '@/utils/restClientUtils';
import type { AnalyticsTableData } from '@/types/types';

interface HistoryTableProps {
  rows: AnalyticsTableData<string>[];
}

export default async function HistoryTable({ rows }: HistoryTableProps) {
  const t = await getTranslations('HistoryPage.HistoryTable');

  const headers = [
    t('timestamp'),
    t('method'),
    t('url'),
    t('latency'),
    t('reqSize'),
    t('respSize'),
    t('status'),
    t('error'),
  ];

  return (
    <Box
      sx={{
        borderRadius: 2,
        overflow: 'hidden',
        border: '1px solid var(--mui-palette-divider)',
        boxShadow: 1,
        overflowX: 'scroll',
      }}
    >
      <Box
        sx={{
          display: 'table',
          width: '100%',
          borderCollapse: 'collapse',
        }}
      >
        <Box
          sx={{
            display: 'table-header-group',
            backgroundColor: 'var(--mui-palette-grey-100)',
            fontWeight: 'bold',
          }}
        >
          <Box sx={{ display: 'table-row' }}>
            {headers.map((title, index) => (
              <Box
                key={title}
                sx={{
                  display: 'table-cell',
                  p: 2,
                  borderBottom: '1px solid var(--mui-palette-divider)',
                  typography: 'body1',
                  fontWeight: 'fontWeightBold',
                  ...(index === 0 && {
                    borderTopLeftRadius: 8,
                  }),
                  ...(index === headers.length - 1 && {
                    borderTopRightRadius: 8,
                  }),
                }}
              >
                {title}
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ display: 'table-row-group' }}>
          {rows.map((row, rowIndex) => (
            <HistoryItem key={row.id} row={row} isLastRow={rowIndex === rows.length - 1} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

type HistoryItemProps = {
  row: AnalyticsTableData<string>;
  isLastRow?: boolean;
};

async function HistoryItem({ row, isLastRow = false }: HistoryItemProps) {
  const locale = await getLocale();

  const getStatusChip = (status: number) => {
    if (status >= 500) return <Chip size="small" label={status} color="warning" sx={{ minWidth: 60 }} />;
    if (status >= 400) return <Chip size="small" label={status} color="error" sx={{ minWidth: 60 }} />;
    return <Chip size="small" label={status} color="success" sx={{ minWidth: 60 }} />;
  };

  const getMethodChip = (method: string) => {
    const methodColors = {
      GET: 'success',
      POST: 'info',
      PUT: 'warning',
      DELETE: 'error',
      PATCH: 'secondary',
      HEAD: 'default',
      OPTIONS: 'default',
    } as const;

    const chipColor = methodColors[method as keyof typeof methodColors];

    return <Chip size="small" label={method} color={chipColor} sx={{ minWidth: 60 }} />;
  };

  const cellStyles = {
    display: 'table-cell',
    p: 2,
    typography: 'body2',
    borderBottom: isLastRow ? 'none' : '1px solid var(--mui-palette-divider)',
  };

  const cellData = [
    getFormatedDate(row.timestamp, locale),
    getMethodChip(row.method),
    row.url,
    row.duration.toString(),
    row.request_size,
    row.response_size,
    getStatusChip(row.status),
    row.error,
  ];

  const url = buildUrl({
    url: row.url,
    method: row.method,
    body: row.data ? row.data : '',
    headers: row.headers,
  });

  return (
    <Box
      component={'a'}
      sx={{
        display: 'table-row',
        cursor: 'pointer',
        textDecoration: 'none',
        color: 'inherit',
        '&:hover': {
          backgroundColor: 'var(--mui-palette-action-hover)',
        },
        ...(isLastRow && {
          '&:last-child td:first-of-type': {
            borderBottomLeftRadius: 8,
          },
          '&:last-child td:last-of-type': {
            borderBottomRightRadius: 8,
          },
        }),
      }}
      href={`/${locale}/${url || 'client'}`}
    >
      {cellData.map((data, index) => (
        <Box key={index} sx={cellStyles}>
          {data}
        </Box>
      ))}
    </Box>
  );
}
