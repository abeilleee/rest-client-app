import { renderHook } from '@testing-library/react';
import { VariablesContext } from '../context/VariablesContext';
import { useVariablesContext } from '../hooks/useVariablesContext';
import type { ReactNode } from 'react';

describe('useVariablesContext', () => {
  it('throws if used outside provider', () => {
    expect(() => renderHook(() => useVariablesContext())).toThrow('useVariables must be used inside VariablesProvider');
  });

  it('returns context value when inside provider', () => {
    const mockContextValue = {
      variables: [],
      loading: false,
      addVariable: jest.fn(),
      updateVariable: jest.fn(),
      removeVariable: jest.fn(),
      clearVariables: jest.fn(),
      applyVariables: jest.fn(),
      applyFormVariables: jest.fn(),
    };

    const wrapper = ({ children }: { children: ReactNode }) => (
      <VariablesContext.Provider value={mockContextValue}>{children}</VariablesContext.Provider>
    );

    const { result } = renderHook(() => useVariablesContext(), { wrapper });
    expect(result.current).toBe(mockContextValue);
  });
});
