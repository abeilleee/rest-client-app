import { METHODS } from '@/components/Client/constants';
import type { HttpMethod, RestRequest } from '@/types/types';
import type { ParamValue } from 'next/dist/server/request/params';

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

export const buildUrl = (data: RestRequest<string>, page = 'client') => {
  const { method, url, body, headers } = data;

  if (!url) {
    return;
  }

  let path = page;
  let encodedBody = '';
  const encodedUrl = encode(url);
  path += `/${method}/${encodedUrl}`;

  // Please check this
  if (/*(method === METHODS.POST || method === METHODS.PUT || method === METHODS.PATCH) &&*/ body) {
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
  const initialValues = {
    currentMethod: METHODS.GET,
    decodedUrl: '',
    decodedBody: '',
    currentHeaders: {},
  };

  if (!params) {
    return initialValues;
  }

  const [method, url, body] = params;
  const currentMethod = method as HttpMethod;
  let decodedUrl: string | null = null;
  let decodedBody: string | null = null;

  // try {
  decodedUrl = url ? decode(url) : initialValues.decodedUrl;
  // } catch () {
  //   redirect('/not-found');
  // }

  // try {
  decodedBody = body ? decode(body) : initialValues.decodedBody;
  // } catch () {
  //   redirect('/not-found');
  // }

  const currentHeaders: Record<string, string> = initialValues.currentHeaders;

  searchParams.forEach((value, key) => {
    const decodedValue = decodeURIComponent(value);
    currentHeaders[key] = decodedValue;
  });

  return {
    currentMethod,
    decodedUrl,
    decodedBody,
    currentHeaders,
  };
};
