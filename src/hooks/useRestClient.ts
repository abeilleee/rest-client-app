import axios from 'axios';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useNotifications } from './useNotifications';
import type { RestRequest, RestResponse } from '@/types/types';
import type { AxiosRequestConfig } from 'axios';

export function useRestClient() {
  const t = useTranslations('useRestClient');
  const { showError } = useNotifications();
  const [response, setResponse] = useState<RestResponse | null>(null);
  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const sendRequest = async (req: RestRequest) => {
    setError(false);
    setResponse(null);
    setLoading(true);

    const axiosConfig: AxiosRequestConfig = {
      url: '/api/proxy',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      data: req,
      timeout: 10000,
    };

    try {
      const response = await axios<RestResponse>(axiosConfig);
      const data = response.data;

      if (data.status >= 200 && data.status < 300) {
        setResponse(data);
      } else {
        setError(true);
        setResponse(data);
      }
    } catch {
      showError(t('errorData'));
      setResponse(null);
    } finally {
      setLoading(false);
    }
  };

  return { response, error, loading, sendRequest };
}
