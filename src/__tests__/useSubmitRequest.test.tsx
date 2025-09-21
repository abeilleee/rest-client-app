import { renderHook, act } from '@testing-library/react';
import { useSubmitRequest } from '@/hooks/client/useSubmitRequest';
import type { RestRequest } from '@/types';

jest.mock('next-intl', () => ({
  useLocale: () => 'en',
}));

const mockSendRequest = jest.fn();

jest.mock('../hooks', () => ({
  useVariablesContext: () => ({
    applyVariables: (v: string) => v,
    applyFormVariables: <T extends RestRequest>(form: T): T => form,
  }),
  useRestClient: () => ({
    response: null,
    error: null,
    loading: false,
    sendRequest: mockSendRequest,
  }),
}));

jest.mock('../utils/restClientUtils', () => ({
  buildUrl: () => 'built-url',
}));

jest.mock('../utils/isEmptyObj', () => ({
  isEmptyObject: () => false,
}));

describe('useSubmitRequest', () => {
  it('calls sendRequest with replaced values', async () => {
    const { result } = renderHook(() => useSubmitRequest());

    const request: RestRequest = {
      method: 'GET',
      url: 'https://example.com',
      headers: { foo: 'bar' },
      body: '',
    };

    await act(async () => {
      await result.current.handleSendRequest(request);
    });

    expect(mockSendRequest).toHaveBeenCalledWith({
      method: 'GET',
      url: 'https://example.com',
      headers: { foo: 'bar' },
      body: '',
    });
  });
});
