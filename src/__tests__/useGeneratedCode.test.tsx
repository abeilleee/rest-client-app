import { renderHook, act, waitFor } from '@testing-library/react';
import { useCodeGenerator } from '../hooks/client/useCodeGenerator';
import type { RestRequest } from '@/types';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => `t(${key})`,
}));

jest.mock('../hooks', () => ({
  useNotifications: () => ({ showError: jest.fn() }),
  useVariablesContext: () => ({
    applyVariables: (v: string) => v,
    applyFormVariables: (v: unknown) => v,
  }),
}));

jest.mock('../utils/generateSnippet', () => ({
  generateSnippet: jest.fn().mockResolvedValue('MOCK_SNIPPET'),
}));

describe('useCodeGenerator', () => {
  it('returns generated snippet if requestData is valid', () => {
    const requestData: RestRequest = {
      url: 'https://example.com',
      headers: { 'Content-Type': 'application/json' },
      body: '{"ok":1}',
      method: 'GET',
    };

    const { result } = renderHook(() => useCodeGenerator({ requestData }));

    act(() => {
      result.current.getGeneratedCode(0);
    });

    return waitFor(() => {
      expect(result.current.generatedCode).toBe('MOCK_SNIPPET');
      expect(result.current.languageSyntax).toBe('cURL');
    });
  });

  it('returns insufficientRequestData if url is empty', () => {
    const requestData: RestRequest = {
      url: '',
      headers: {},
      body: '',
      method: 'GET',
    };

    const { result } = renderHook(() => useCodeGenerator({ requestData }));

    act(() => {
      result.current.getGeneratedCode(0);
    });

    expect(result.current.generatedCode).toBe('t(insufficientRequestData)');
    expect(result.current.languageSyntax).toBe('plaintext');
  });
});
