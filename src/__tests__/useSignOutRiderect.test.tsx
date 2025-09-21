import { renderHook } from '@testing-library/react';
import { useSignOutRedirect } from '../hooks/useSignOutRedirect';

jest.mock('../i18n/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    refresh: jest.fn(),
  }),
}));

jest.mock('../utils/supabase/client', () => ({
  createClient: () => ({
    auth: {
      onAuthStateChange: jest.fn(() => ({ data: { subscription: { unsubscribe: jest.fn() } } })),
    },
  }),
}));

describe('useSignOutRedirect', () => {
  it('renders and unmounts without crashing', () => {
    const { unmount } = renderHook(() => {
      useSignOutRedirect();
    });
    unmount();
  });
});
