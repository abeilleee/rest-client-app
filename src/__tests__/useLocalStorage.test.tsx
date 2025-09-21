import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from '../hooks/useLocalStorage';

describe('useLocalStorage', () => {
  const key = 'test-key';

  beforeEach(() => {
    window.localStorage.clear();
  });

  it('should use initial value if localStorage is empty', () => {
    const { result } = renderHook(() => useLocalStorage(key, 'initial'));

    expect(result.current[0]).toBe('initial');
  });

  it('should store and retrieve value from localStorage', () => {
    const { result } = renderHook(() => useLocalStorage(key, 'initial'));

    act(() => {
      result.current[1]('newValue');
    });

    expect(result.current[0]).toBe('newValue');
    expect(window.localStorage.getItem(key)).toBe(JSON.stringify('newValue'));
  });

  it('should call onError if JSON.parse fails', () => {
    const onError = jest.fn();
    window.localStorage.setItem(key, 'invalid-json');

    const { result } = renderHook(() => useLocalStorage(key, 'fallback', onError));

    expect(result.current[0]).toBe('fallback');
    expect(onError).toHaveBeenCalled();
  });
});
