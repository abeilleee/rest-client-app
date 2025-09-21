import { render, screen } from '@testing-library/react';
import AnalyticsDashboard from '../components/History/AnalyticsDashboard';
import type { AnalyticsData } from '../types/types';
import type { generateAnalyticsStats } from '../utils/analyticsStats';

jest.mock('../components/History/RequestMetrics', () => ({
  __esModule: true,
  default: ({ stats }: { stats: ReturnType<typeof generateAnalyticsStats> }) => (
    <div>RequestMetrics: {JSON.stringify(stats)}</div>
  ),
}));

jest.mock('../components/History/PerformanceMetrics', () => ({
  __esModule: true,
  default: ({ stats }: { stats: ReturnType<typeof generateAnalyticsStats> }) => (
    <div>PerformanceMetrics: {JSON.stringify(stats)}</div>
  ),
}));

const mockStats = { totalRequests: 10, avgResponseTime: 200 };
jest.mock('../utils/analyticsStats', () => ({
  generateAnalyticsStats: jest.fn(() => mockStats),
}));

describe('AnalyticsDashboard', () => {
  const sampleData: AnalyticsData[] = [{} as AnalyticsData, {} as AnalyticsData];

  it('renders RequestMetrics and PerformanceMetrics with stats', () => {
    render(<AnalyticsDashboard data={sampleData} />);

    expect(screen.getByText(/RequestMetrics/i)).toHaveTextContent(JSON.stringify(mockStats));
    expect(screen.getByText(/PerformanceMetrics/i)).toHaveTextContent(JSON.stringify(mockStats));
  });
});
