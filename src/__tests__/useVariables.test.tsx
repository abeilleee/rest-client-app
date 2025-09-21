import { renderHook, act } from '@testing-library/react';
import { useVariables } from '../hooks/useVariables';

jest.mock('../hooks/useLocalStorage', () => ({
  useLocalStorage: jest.fn(() => [{}, jest.fn()]),
}));

jest.mock('../hooks/useNotifications', () => ({
  useNotifications: jest.fn(() => ({ showError: jest.fn() })),
}));

jest.mock('../hooks/useSupabaseUser', () => ({
  useSupabaseUser: jest.fn(() => ({ userId: 'test-user' })),
}));

jest.mock('next-intl', () => ({
  useTranslations: jest.fn(() => (key: string) => key),
}));

describe('useVariables', () => {
  it('should return variables and functions', () => {
    const { result } = renderHook(() => useVariables());

    expect(Array.isArray(result.current.variables)).toBe(true);
    expect(typeof result.current.addVariable).toBe('function');
    expect(typeof result.current.updateVariable).toBe('function');
    expect(typeof result.current.removeVariable).toBe('function');
    expect(typeof result.current.clearVariables).toBe('function');
    expect(typeof result.current.applyVariables).toBe('function');
    expect(typeof result.current.applyFormVariables).toBe('function');
    expect(typeof result.current.loading).toBe('boolean');

    act(() => {
      result.current.addVariable('key1', 'value1');
    });
  });
});
