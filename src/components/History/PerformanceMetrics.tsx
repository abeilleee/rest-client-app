import DataUsage from '@mui/icons-material/DataUsage';
import Speed from '@mui/icons-material/Speed';
import { Paper, Stack, Typography } from '@mui/material';
import { getTranslations } from 'next-intl/server';
import type { AnalyticsStats } from '@/types/types';

type PerformanceMetricsProps = {
  stats: AnalyticsStats;
};

export default async function PerformanceMetrics({ stats }: PerformanceMetricsProps) {
  const t = await getTranslations('HistoryPage.AnalyticsDashboard.PerformanceMetrics');

  return (
    <Paper elevation={2} sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>
      <Typography variant="h6">{t('title')}</Typography>

      <MetricRow
        icon={Speed}
        title={t('avgLatency')}
        value={t('unitTime', { value: stats.avgDuration.toFixed(0) })}
        subtitle={t('avgLatencySubtitle', {
          min: stats.minDuration.toString(),
          max: stats.maxDuration.toString(),
        })}
        color="info"
      />

      <MetricRow
        icon={DataUsage}
        title={t('avgRequestSize')}
        value={t('unitBype', { value: stats.avgRequestSize.toFixed(0) })}
        subtitle={t('avgRequestSizeSubtitle', {
          min: stats.minRequestSize.toString(),
          max: stats.maxRequestSize.toString(),
        })}
        color="secondary"
      />

      <MetricRow
        icon={DataUsage}
        title={t('avgResponseSize')}
        value={t('unitBype', { value: stats.avgResponseSize.toFixed(0) })}
        subtitle={t('avgResponseSizeSubtitle', {
          min: stats.minResponseSize.toString(),
          max: stats.maxResponseSize.toString(),
        })}
        color="success"
      />
    </Paper>
  );
}

type MetricRowProps = {
  icon: React.ElementType;
  title: string;
  value: string;
  subtitle: string;
  color: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'secondary';
};

function MetricRow({ icon: Icon, title, value, subtitle, color }: MetricRowProps) {
  return (
    <Stack direction="row" gap={1} justifyContent="space-between">
      <Stack direction="row" alignItems="center" gap={1} flex={1}>
        <Icon color={color} sx={{ fontSize: 20 }} />
        <Stack>
          <Typography variant="body2" fontWeight="medium">
            {title}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        </Stack>
      </Stack>
      <Typography variant="body2" fontWeight="bold">
        {value}
      </Typography>
    </Stack>
  );
}
