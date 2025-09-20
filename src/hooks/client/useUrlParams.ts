import { useParams, useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useMemo, useState } from 'react';
import { HEADER_INITIAL_VALUES, METHODS } from '@/components/Client/constants';
import { useNotifications } from '@/hooks';
import { isValidMethod, parseUrl, transformHeadersToInitialArray } from '@/utils';

export const useUrlParams = () => {
  const { params } = useParams();
  const searchParams = useSearchParams();
  const { showError } = useNotifications();
  const t = useTranslations('ClientPage');
  const locale = useLocale();
  const [error, setError] = useState(false);

  const parsedData = useMemo(() => {
    try {
      let parsedUrl = parseUrl(params, searchParams);

      if (parsedUrl && !isValidMethod(parsedUrl.method)) {
        parsedUrl = { ...parsedUrl, method: METHODS.GET };
        throw Error();
      }

      return parsedUrl;
    } catch {
      setError(true);
    }
  }, [params, searchParams]);

  useEffect(() => {
    if (error) {
      showError(t('incorrectURLError'));
      window.history.pushState(null, '', `/${locale}/client`);
    }
    setError(false);
  });

  const decodedHeaders = useMemo(() => {
    if (parsedData && parsedData.headers) {
      const decodedHeaders = transformHeadersToInitialArray(parsedData.headers);
      return decodedHeaders;
    }

    return [HEADER_INITIAL_VALUES];
  }, [parsedData]);

  return {
    ...parsedData,
    headers: decodedHeaders,
  };
};
