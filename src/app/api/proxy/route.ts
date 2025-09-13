import axios from 'axios';
import { NextResponse } from 'next/server';
import { restRequestSchema } from '@/utils/validation';
import type { RestResponse } from '@/types/types';
import type { RestRequestValidated } from '@/utils/validation';
import type { AxiosRequestConfig } from 'axios';

function getSizeInBytes(obj: unknown): number {
  if (!obj) return 0;
  return Buffer.byteLength(JSON.stringify(obj), 'utf-8');
}

export async function POST(req: Request) {
  const requestTimestamp = new Date();
  const json: unknown = await req.json();
  const restReq: RestRequestValidated = restRequestSchema.parse(json);

  const startTime = Date.now();

  const axiosConfig: AxiosRequestConfig = {
    url: restReq.url,
    method: restReq.method,
    headers: restReq.headers,
    data: restReq.body,
    timeout: 10000,
    validateStatus: () => true,
  };

  const requestSize = getSizeInBytes(restReq.body);

  try {
    const axiosRes = await axios(axiosConfig);
    const duration = Date.now() - startTime;

    const responseSize = getSizeInBytes(axiosRes.data);

    const restRes: RestResponse = {
      duration,
      status: axiosRes.status,
      statusText: axiosRes.statusText,
      data: axiosRes.data,
      headers: axiosRes.headers as Record<string, string>,
    };

    const analytics = {
      duration,
      status: axiosRes.status,
      timestamp: requestTimestamp.toISOString(),
      method: restReq.method,
      requestSize,
      responseSize,
      error: (axiosRes.data as { error?: string }).error ?? null,
      url: restReq.url,
    };
    console.log('[Analytics]', analytics);

    return NextResponse.json(restRes);
  } catch (err: unknown) {
    const duration = Date.now() - startTime;
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';

    const restRes: RestResponse = {
      duration,
      status: 500,
      statusText: 'Internal Server Error',
      data: null,
      headers: {},
      error: errorMsg,
    };

    return NextResponse.json(restRes, { status: 500 });
  }
}
