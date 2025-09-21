import { renderHook, act } from '@testing-library/react';
import { HEADER_INITIAL_VALUES } from '@/components/Client/constants';
import { useHeaders } from '@/hooks/client/useHeaders';

describe('useHeaders', () => {
  it('initializes with default header', () => {
    const { result } = renderHook(() => useHeaders([HEADER_INITIAL_VALUES]));

    expect(result.current.headers.length).toBe(1);
    expect(result.current.headers[0].key).toBe(HEADER_INITIAL_VALUES.key);
    expect(result.current.headers[0].value).toBe(HEADER_INITIAL_VALUES.value);
  });

  it('adds a new header', () => {
    const { result } = renderHook(() => useHeaders([HEADER_INITIAL_VALUES]));

    act(() => {
      result.current.addHeader();
    });

    expect(result.current.headers.length).toBe(2);
    expect(result.current.headers[1].key).toBe(HEADER_INITIAL_VALUES.key);
    expect(result.current.headers[1].value).toBe(HEADER_INITIAL_VALUES.value);
  });

  it('updates a header', () => {
    const { result } = renderHook(() => useHeaders([HEADER_INITIAL_VALUES]));

    act(() => {
      result.current.updateHeader(result.current.headers[0].id, 'key', 'NewKey');
    });

    expect(result.current.headers[0].key).toBe('NewKey');
  });

  it('deletes a header', () => {
    const { result } = renderHook(() => useHeaders([HEADER_INITIAL_VALUES]));

    act(() => {
      result.current.deleteHeader(result.current.headers[0].id);
    });

    expect(result.current.headers.length).toBe(0);
  });
});
