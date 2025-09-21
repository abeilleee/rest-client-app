import { renderHook, act } from '@testing-library/react';
import axios from 'axios';
import { useRestClient } from '../hooks/useRestClient';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

const showErrorMock = jest.fn();
jest.mock('../hooks/useNotifications', () => ({
  useNotifications: () => ({ showError: showErrorMock }),
}));

jest.mock('axios');
const mockedAxios = axios as jest.MockedFunction<typeof axios>;

describe('useRestClient', () => {
  beforeEach(() => {
    mockedAxios.mockReset();
    showErrorMock.mockReset();
  });

  it('handles successful request', async () => {
    mockedAxios.mockResolvedValue({
      data: { status: 200, body: 'ok' },
      status: 200,
    });

    const { result } = renderHook(() => useRestClient());

    await act(async () => {
      await result.current.sendRequest({ url: '/test', method: 'GET' });
    });

    expect(result.current.response).toEqual({ status: 200, body: 'ok' });
    expect(result.current.error).toBe(false);
    expect(result.current.loading).toBe(false);
  });

  it('handles request error', async () => {
    mockedAxios.mockRejectedValue(new Error('Network Error'));

    const { result } = renderHook(() => useRestClient());

    await act(async () => {
      await result.current.sendRequest({ url: '/test', method: 'GET' });
    });

    expect(result.current.response).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(showErrorMock).toHaveBeenCalledWith('errorData');
  });
});
