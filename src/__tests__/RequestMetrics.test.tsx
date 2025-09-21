import { render, screen, within } from '@testing-library/react';
import RequestMetrics from '../components/History/RequestMetrics';
import type { AnalyticsStats } from '@/types/types';

jest.mock('next-intl/server', () => ({
  getTranslations: jest.fn(() => (key: string) => key),
}));

const mockStats: AnalyticsStats = {
  totalRequests: 100,
  successRequests: 80,
  clientErrorRequests: 10,
  serverErrorRequests: 10,
  successRate: 80,
  clientErrorRate: 10,
  serverErrorRate: 10,

  avgDuration: 120,
  minDuration: 100,
  maxDuration: 150,

  avgRequestSize: 300,
  minRequestSize: 200,
  maxRequestSize: 400,

  avgResponseSize: 800,
  minResponseSize: 500,
  maxResponseSize: 1000,
};

describe('RequestMetrics', () => {
  it('renders all metrics correctly', async () => {
    const element = await RequestMetrics({ stats: mockStats });
    render(element);

    expect(await screen.findByText('totalRequests')).toBeInTheDocument();
    expect(await screen.findByText(String(mockStats.totalRequests))).toBeInTheDocument();

    const metrics = [
      { label: 'successRequests', value: 80, percent: 80 },
      { label: 'clientErrors', value: 10, percent: 10 },
      { label: 'serverErrors', value: 10, percent: 10 },
    ];

    for (const metric of metrics) {
      const labelElement = await screen.findByText(metric.label);
      expect(labelElement).toBeInTheDocument();

      const row = labelElement.closest<HTMLElement>('div.MuiStack-root.css-1m6ar3b-MuiStack-root');
      expect(row).toBeTruthy();

      if (row) {
        const utils = within(row);

        expect(utils.getByText(String(metric.value))).toBeInTheDocument();

        const progressContainer = row.nextElementSibling;
        if (progressContainer instanceof HTMLElement) {
          const progressUtils = within(progressContainer);
          expect(progressUtils.getByText(`${metric.percent.toFixed(1)}%`)).toBeInTheDocument();
        }
      }
    }
  });
});
