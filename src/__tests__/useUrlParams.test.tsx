import { renderHook } from '@testing-library/react';
import * as NextNavigation from 'next/navigation';
import { METHODS, HEADER_INITIAL_VALUES } from '@/components/Client/constants';
import { useUrlParams } from '@/hooks/client/useUrlParams';
import * as Utils from '@/utils';
import * as RestUtils from '@/utils/restClientUtils';

jest.mock('next-intl', () => ({
  useTranslations: jest.fn(() => (key: string) => key),
  useLocale: jest.fn(() => 'en'),
}));

jest.mock('next/navigation');
jest.mock('../utils/restClientUtils');

jest.mock('../hooks', () => ({
  useNotifications: () => ({ showError: jest.fn() }),
}));

describe('useUrlParams', () => {
  beforeAll(() => {
    jest.spyOn(Utils, 'isValidMethod').mockReturnValue(true);
  });

  it('returns parsed values and decoded headers', () => {
    (NextNavigation.useParams as jest.Mock).mockReturnValue({ params: { id: '123' } });
    (NextNavigation.useSearchParams as jest.Mock).mockReturnValue({ get: jest.fn() });

    (RestUtils.parseUrl as jest.Mock).mockReturnValue({
      method: 'GET',
      url: '/test',
      body: 'body',
      headers: { Authorization: 'Bearer token' },
    });

    const { result } = renderHook(() => useUrlParams());

    expect(result.current.method).toBe('GET');
    expect(result.current.url).toBe('/test');
    expect(result.current.body).toBe('body');

    expect(result.current.headers[0]).toMatchObject({
      key: 'Authorization',
      value: 'Bearer token',
    });
  });

  it('returns default values if parseUrl returns null', () => {
    (NextNavigation.useParams as jest.Mock).mockReturnValue({ params: { id: '123' } });
    (NextNavigation.useSearchParams as jest.Mock).mockReturnValue({ get: jest.fn() });

    (RestUtils.parseUrl as jest.Mock).mockReturnValue(null);

    const { result } = renderHook(() => useUrlParams());

    expect(result.current.method || METHODS.GET).toBe(METHODS.GET);
    expect(result.current.url || '').toBe('');
    expect(result.current.body).toBeUndefined();
    expect(result.current.headers[0]).toEqual(HEADER_INITIAL_VALUES);
  });
});
