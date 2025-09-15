import { Grid } from '@mui/material';
import { generateAnalyticsStats } from '@/utils/analyticsStats';
import PerformanceMetrics from './PerformanceMetrics';
import RequestMetrics from './RequestMetrics';
import type { AnalyticsData } from '@/types/types';

interface AnalyticsDashboardProps {
  data: AnalyticsData[];
}

export default function AnalyticsDashboard({ data }: AnalyticsDashboardProps) {
  const stats = generateAnalyticsStats(data);

  return (
    <Grid container spacing={4} alignItems={'stretch'}>
      <Grid size={6}>
        <RequestMetrics stats={stats} />
      </Grid>
      <Grid size={6}>
        <PerformanceMetrics stats={stats} />
      </Grid>
    </Grid>
  );
}
