import { useLocale } from 'next-intl';
import { useCallback } from 'react';
import { useVariables, useRestClient } from '@/hooks';
import { isEmptyObject } from '@/utils/isEmptyObj';
import { buildUrl } from '@/utils/restClientUtils';
import type { RestRequest } from '@/types';

export const useSubmitRequest = (data: RestRequest) => {
  const locale = useLocale();
  const { applyFormVariables, applyVariables } = useVariables();
  const { response, error, loading, sendRequest } = useRestClient();
  const { method, url, headers, body } = data;

  const formToApplyVariables = {
    url,
    headers,
    body: { body },
  };

  const {
    url: replacedUrl,
    headers: replacedHeaders,
    body: replacedBody,
  } = applyFormVariables(formToApplyVariables, applyVariables);

  const handleSendRequest = useCallback(async () => {
    const buildedUrl = buildUrl({
      method: method,
      url: replacedUrl,
      headers: replacedHeaders,
      body: replacedBody,
    });

    const isEmpty = isEmptyObject(replacedHeaders);

    await sendRequest({
      url: url,
      method,
      headers: isEmpty ? {} : replacedHeaders,
      body: { body },
    });

    if (buildedUrl) window.history.pushState(null, '', `/${locale}/${buildedUrl}`);
  }, [method, replacedUrl, replacedHeaders, replacedBody, sendRequest, url, body, locale]);

  return {
    response,
    error,
    loading,
    handleSendRequest,
  };
};
