import type { AnalyticsData, AnalyticsStats } from '@/types/types';

export const generateAnalyticsStats = (data: AnalyticsData[]): AnalyticsStats => {
  if (data.length === 0) {
    return getEmptyStats();
  }

  const totalRequests = data.length;
  const successRequests = data.filter((item) => item.status < 400).length;
  const clientErrorRequests = data.filter((item) => item.status >= 400 && item.status < 500).length;
  const serverErrorRequests = data.filter((item) => item.status >= 500).length;
  const successRate = (successRequests / totalRequests) * 100;
  const clientErrorRate = (clientErrorRequests / totalRequests) * 100;
  const serverErrorRate = (serverErrorRequests / totalRequests) * 100;

  const durations = data.map((item) => item.duration);
  const requestSizes = data.map((item) => item.request_size);
  const responseSizes = data.map((item) => item.response_size);

  const avgDuration = durations.reduce((sum, d) => sum + d, 0) / totalRequests;
  const avgRequestSize = requestSizes.reduce((sum, s) => sum + s, 0) / totalRequests;
  const avgResponseSize = responseSizes.reduce((sum, s) => sum + s, 0) / totalRequests;

  return {
    totalRequests,
    successRequests,
    clientErrorRequests,
    serverErrorRequests,
    successRate,
    clientErrorRate,
    serverErrorRate,

    avgDuration,
    minDuration: Math.min(...durations),
    maxDuration: Math.max(...durations),

    avgRequestSize,
    minRequestSize: Math.min(...requestSizes),
    maxRequestSize: Math.max(...requestSizes),

    avgResponseSize,
    minResponseSize: Math.min(...responseSizes),
    maxResponseSize: Math.max(...responseSizes),
  };
};

const getEmptyStats = (): AnalyticsStats => ({
  totalRequests: 0,
  successRequests: 0,
  clientErrorRequests: 0,
  serverErrorRequests: 0,
  successRate: 0,
  clientErrorRate: 0,
  serverErrorRate: 0,

  avgDuration: 0,
  minDuration: 0,
  maxDuration: 0,

  avgRequestSize: 0,
  minRequestSize: 0,
  maxRequestSize: 0,

  avgResponseSize: 0,
  minResponseSize: 0,
  maxResponseSize: 0,
});
