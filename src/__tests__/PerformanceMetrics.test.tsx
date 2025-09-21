import { render, screen } from '@testing-library/react';
import PerformanceMetrics from '../components/History/PerformanceMetrics';
import type { AnalyticsStats } from '@/types/types';

jest.mock('next-intl/server', () => ({
  getTranslations: jest.fn(() => (key: string, options?: { value?: number }) => {
    return options?.value !== undefined ? `${key}:${String(options.value)}` : key;
  }),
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

describe('PerformanceMetrics', () => {
  it('renders all metric rows with mocked translations', async () => {
    const element = await PerformanceMetrics({ stats: mockStats });
    render(element);

    expect(await screen.findByText('title')).toBeInTheDocument();

    expect(await screen.findByText('avgLatency')).toBeInTheDocument();
    expect(await screen.findByText('unitTime:120')).toBeInTheDocument();

    expect(await screen.findByText('avgRequestSize')).toBeInTheDocument();
    expect(await screen.findByText('unitBype:300')).toBeInTheDocument();

    expect(await screen.findByText('avgResponseSize')).toBeInTheDocument();
    expect(await screen.findByText('unitBype:800')).toBeInTheDocument();
  });
});
