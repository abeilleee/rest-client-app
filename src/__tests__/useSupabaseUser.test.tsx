import { renderHook, waitFor } from '@testing-library/react';
import { useSupabaseUser } from '../hooks/useSupabaseUser';

const unsubscribeMock = jest.fn();

jest.mock('../utils/supabase/client', () => ({
  createClient: () => ({
    auth: {
      getUser: jest.fn().mockResolvedValue({ data: { user: { id: '123' } }, error: null }),
      onAuthStateChange: jest.fn(() => ({
        data: { subscription: { unsubscribe: unsubscribeMock } },
      })),
    },
  }),
}));

describe('useSupabaseUser', () => {
  it('renders and unmounts without crashing', async () => {
    const { unmount, result } = renderHook(() => useSupabaseUser());

    await waitFor(() => {
      expect(result.current.userId).toBe('123');
    });

    unmount();
    expect(unsubscribeMock).toHaveBeenCalled();
  });
});
