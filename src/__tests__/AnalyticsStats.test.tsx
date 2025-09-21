import { generateAnalyticsStats } from '@/utils/analyticsStats';
import type { HttpMethod, AnalyticsData } from '@/types/types';

describe('generateAnalyticsStats', () => {
  it('returns empty stats for empty data', () => {
    const result = generateAnalyticsStats([]);
    expect(result.totalRequests).toBe(0);
  });

  it('calculates stats correctly for sample data', () => {
    const data: AnalyticsData[] = [
      {
        status: 200,
        duration: 100,
        request_size: 50,
        response_size: 200,
        url: '/a',
        method: 'GET' as HttpMethod,
        error: '',
        timestamp: '0',
      },
      {
        status: 404,
        duration: 200,
        request_size: 100,
        response_size: 300,
        url: '/b',
        method: 'POST' as HttpMethod,
        error: '',
        timestamp: '1',
      },
      {
        status: 500,
        duration: 300,
        request_size: 150,
        response_size: 400,
        url: '/c',
        method: 'GET' as HttpMethod,
        error: 'Server error',
        timestamp: '2',
      },
    ];

    const result = generateAnalyticsStats(data);

    expect(result.totalRequests).toBe(3);
    expect(result.successRequests).toBe(1);
    expect(result.clientErrorRequests).toBe(1);
    expect(result.serverErrorRequests).toBe(1);

    expect(result.avgDuration).toBe((100 + 200 + 300) / 3);
  });
});
