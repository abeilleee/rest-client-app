import CheckCircle from '@mui/icons-material/CheckCircle';
import Error from '@mui/icons-material/Error';
import Warning from '@mui/icons-material/Warning';
import { Paper, Stack, Typography, LinearProgress } from '@mui/material';
import { getTranslations } from 'next-intl/server';
import type { AnalyticsStats } from '@/types/types';

type RequestAnaliticsProps = {
  stats: AnalyticsStats;
};

export default async function RequestMetrics({ stats }: RequestAnaliticsProps) {
  const t = await getTranslations('HistoryPage.AnalyticsDashboard.RequestMetrics');

  return (
    <Paper elevation={2} sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1, height: '100%' }}>
      <Stack direction="row" justifyContent="space-between">
        <Typography variant="h6">{t('totalRequests')}</Typography>
        <Typography variant="h6">{stats.totalRequests}</Typography>
      </Stack>

      <MetricRow
        icon={CheckCircle}
        title={t('successRequests')}
        value={stats.successRequests}
        percentage={stats.successRate}
        color="success"
      />

      <MetricRow
        icon={Warning}
        title={t('clientErrors')}
        value={stats.clientErrorRequests}
        percentage={stats.clientErrorRate}
        color="warning"
      />

      <MetricRow
        icon={Error}
        title={t('serverErrors')}
        value={stats.serverErrorRequests}
        percentage={stats.serverErrorRate}
        color="error"
      />
    </Paper>
  );
}

type MetricRowProps = {
  icon: React.ElementType;
  title: string;
  value: number;
  percentage: number;
  color: 'primary' | 'success' | 'warning' | 'error';
};

function MetricRow({ icon: Icon, title, value, percentage, color }: MetricRowProps) {
  return (
    <Stack gap={1}>
      <Stack direction="row" gap={1} justifyContent="space-between">
        <Stack direction="row" gap={1}>
          <Icon color={color} sx={{ fontSize: 20 }} />
          <Typography variant="body2" fontWeight="medium">
            {title}
          </Typography>
        </Stack>
        <Typography variant="body2" fontWeight="bold">
          {value}
        </Typography>
      </Stack>
      <Stack gap={0.5}>
        <LinearProgress variant="determinate" value={percentage} color={color} sx={{ height: 6, borderRadius: 3 }} />
        <Typography variant="caption" color="text.secondary">
          {percentage.toFixed(1)}%
        </Typography>
      </Stack>
    </Stack>
  );
}
