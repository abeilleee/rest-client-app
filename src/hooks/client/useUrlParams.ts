import { useParams, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { parseUrl } from '@/utils/restClientUtils';

export const useUrlParams = () => {
  const { params } = useParams();
  const searchParams = useSearchParams();

  const parsedData = useMemo(() => {
    return parseUrl(params, searchParams);
  }, [params, searchParams]);

  //TODO: добавить замену на variables ()
  const { currentMethod, decodedUrl, decodedBody, currentHeaders } = parsedData;

  const decodedHeaders = useMemo(() => {
    return Object.entries(currentHeaders).map(([key, value]) => ({
      id: crypto.randomUUID(),
      key,
      value,
    }));
  }, [currentHeaders]);

  return {
    currentMethod,
    decodedUrl,
    decodedBody,
    decodedHeaders,
  };
};
