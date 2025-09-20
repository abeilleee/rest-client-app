import { useState } from 'react';
import { METHODS } from '@/components/Client/constants';
import { useUrlParams, useHeaders } from '@/hooks';
import type { HttpMethod } from '@/types';

export const useFormState = () => {
  const { method, url, body: decodedBody, headers: decodedHeaders } = useUrlParams();
  const initialValues = {
    method: method || (METHODS.GET as HttpMethod),
    url: url || '',
    body: decodedBody || '',
    headers: decodedHeaders,
  };
  const [currentMethod, setCurrentMethod] = useState(initialValues.method);
  const [currentRequestUrl, setCurrentRequestUrl] = useState(initialValues.url);
  const { headers, addHeader, updateHeader, deleteHeader } = useHeaders(initialValues.headers);
  const [body, setBody] = useState(initialValues.body);

  return {
    currentMethod,
    currentRequestUrl,
    headers,
    body,
    setCurrentMethod,
    setCurrentRequestUrl,
    setBody,
    addHeader,
    updateHeader,
    deleteHeader,
  };
};
