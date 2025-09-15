import { useState } from 'react';
import { useHeaders } from './useHeaders';
import { useUrlParams } from './useUrlParams';

export const useFormState = () => {
  const { currentMethod, decodedUrl, decodedBody, decodedHeaders } = useUrlParams();
  const [method, setMethod] = useState(currentMethod);
  const [url, setUrl] = useState(decodedUrl);
  const { headers, addHeader, updateHeader, deleteHeader, setHeaders } = useHeaders(decodedHeaders);
  const [body, setBody] = useState(decodedBody);

  return {
    method,
    url,
    headers,
    body,
    setMethod,
    setUrl,
    setHeaders,
    setBody,
    addHeader,
    updateHeader,
    deleteHeader,
  };
};
