import { useLocale } from 'next-intl';
import { useCallback } from 'react';
import { useRestClient, useVariablesContext } from '@/hooks';
import { isEmptyObject } from '@/utils/isEmptyObj';
import { buildUrl } from '@/utils/restClientUtils';
import type { RestRequest } from '@/types';

export const useSubmitRequest = () => {
  const locale = useLocale();
  const { applyFormVariables, applyVariables } = useVariablesContext();
  const { response, error, loading, sendRequest } = useRestClient();

  const handleSendRequest = useCallback(
    async ({ url, method, headers, body }: RestRequest<string>) => {
      const formToApplyVariables = {
        method,
        url,
        headers,
        body,
      };

      const {
        url: replacedUrl,
        headers: replacedHeaders,
        body: replacedBody,
      } = applyFormVariables(formToApplyVariables, applyVariables);

      const buildedUrl = buildUrl({
        method: method,
        url: replacedUrl,
        headers: replacedHeaders,
        body: replacedBody,
      });

      const isEmpty = isEmptyObject(replacedHeaders);

      await sendRequest({
        method,
        url: replacedUrl,
        headers: isEmpty ? {} : replacedHeaders,
        body: replacedBody,
      });

      if (buildedUrl) window.history.pushState(null, '', `/${locale}/${buildedUrl}`);
    },
    [applyFormVariables, applyVariables, sendRequest, locale],
  );

  return {
    response,
    error,
    loading,
    handleSendRequest,
  };
};
