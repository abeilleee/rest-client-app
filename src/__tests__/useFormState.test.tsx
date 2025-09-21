import { renderHook, act } from '@testing-library/react';
import { useFormState } from '../hooks/client/useFormState';

interface Header {
  id: string;
  key: string;
  value: string;
}

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
  useFormatter: () => (value: string) => value,
  NextIntlClientProvider: ({ children }: { children: React.ReactNode }) => children,
}));

jest.mock('../hooks/client/useUrlParams', () => ({
  useUrlParams: () => ({
    method: 'GET',
    url: 'https://example.com',
    body: 'body content',
    headers: [{ id: '1', key: 'X-Test', value: '123' }],
  }),
}));

jest.mock('../hooks/client/useHeaders', () => ({
  useHeaders: (initialHeaders: Header[]) => ({
    headers: initialHeaders,
    addHeader: jest.fn(),
    updateHeader: jest.fn(),
    deleteHeader: jest.fn(),
    setHeaders: jest.fn(),
  }),
}));

describe('useFormState', () => {
  it('returns initial state correctly', () => {
    const { result } = renderHook(() => useFormState());

    expect(result.current.currentMethod).toBe('GET');
    expect(result.current.currentRequestUrl).toBe('https://example.com');
    expect(result.current.body).toBe('body content');
    expect(result.current.headers).toEqual([{ id: '1', key: 'X-Test', value: '123' }]);
  });

  it('allows updating method and url', () => {
    const { result } = renderHook(() => useFormState());

    act(() => {
      result.current.setCurrentMethod('POST');
      result.current.setCurrentRequestUrl('https://changed.com');
    });

    expect(result.current.currentMethod).toBe('POST');
    expect(result.current.currentRequestUrl).toBe('https://changed.com');
  });
});
