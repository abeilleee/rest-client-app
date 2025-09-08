export interface HistoryRequest {
  id: number;
  method: string;
  url: string;
  status: number;
  duration: number;
  timestamp: string;
  requestSize?: number;
  responseSize?: number;
  error?: string | null;
}

// export const mockRequests: HistoryRequest[] = [];

export const mockRequests: HistoryRequest[] = [
  {
    id: 1,
    method: 'GET',
    url: 'https://api.example.com/pigs/fly/test-flight/with-unicorns-rainbows-and-ice-cream-party-for-everyone-who-loves-bacon-and-cupcakes-and-sings-on-fridays',
    status: 200,
    duration: 120,
    timestamp: '2025-09-04T12:00:00.000Z',
    requestSize: 1024,
    responseSize: 2048,
    error: null,
  },
  {
    id: 2,
    method: 'POST',
    url: 'https://api.example.com/pigs/fly/test-flight-longer',
    status: 201,
    duration: 250,
    timestamp: '2025-10-04T12:00:00.000Z',
    requestSize: 2048,
    responseSize: 1024,
    error: 'Not Found',
  },
  {
    id: 3,
    method: 'PUT',
    url: 'https://api.example.com/bees/honey/collect',
    status: 200,
    duration: 180,
    timestamp: '2025-11-04T12:00:00.000Z',
    requestSize: 512,
    responseSize: 1024,
    error: null,
  },
  {
    id: 4,
    method: 'DELETE',
    url: 'https://api.example.com/mentor/magic-debug',
    status: 404,
    duration: 100,
    timestamp: '2025-12-04T12:00:00.000Z',
    requestSize: 256,
    responseSize: 0,
    error: 'Not Found',
  },
];
