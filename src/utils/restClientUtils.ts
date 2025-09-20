import { METHODS } from '@/components/Client/constants';
import type { RestRequest } from '@/types/types';
import type { ParamValue } from 'next/dist/server/request/params';

export const isValidMethod = (value: string) => {
  return Object.keys(METHODS).includes(value.toUpperCase());
};

const encode = (str: string): string => {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const base64 = btoa(String.fromCharCode(...data));
  return base64.replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
};

export const decode = (base64: string): string => {
  const standardBase64 = base64.replace(/-/g, '+').replace(/_/g, '/');
  const paddedBase64 = standardBase64 + '='.repeat((4 - (standardBase64.length % 4)) % 4);
  const binaryString = atob(paddedBase64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
};

export const buildUrl = (data: RestRequest, page = 'client') => {
  const { method, url, body, headers } = data;

  if (!url) {
    return;
  }

  let path = page;
  let encodedBody = '';
  const encodedUrl = encode(url);
  path += `/${method}/${encodedUrl}`;

  if (body) {
    encodedBody = encode(body);
    path += `/${encodedBody}`;
  }

  const queryParams = new URLSearchParams();

  if (headers) {
    Object.entries(headers).forEach((header) => {
      queryParams.append(header[0], encodeURIComponent(header[1]));
    });
    path += `?${queryParams.toString()}`;
  }

  return path;
};

export const parseUrl = (params: ParamValue, searchParams: URLSearchParams) => {
  if (!params) {
    return null;
  }

  const [method, url, body] = params;
  const currentMethod = method.toUpperCase();
  const decodedUrl = url ? decode(url) : '';
  const decodedBody = body ? decode(body) : '';
  const currentHeaders: Record<string, string> = {};

  searchParams.forEach((value, key) => {
    const decodedValue = decodeURIComponent(value);
    currentHeaders[key] = decodedValue;
  });

  return {
    method: currentMethod,
    url: decodedUrl,
    body: decodedBody,
    headers: currentHeaders,
  } as RestRequest;
};
