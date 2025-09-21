jest.mock('../hooks/client/useCodeGenerator', () => ({
  useCodeGenerator: jest.fn(),
}));
jest.mock('../hooks/useRestClient', () => ({
  useRestClient: jest.fn(),
}));
jest.mock('../hooks/useNotifications', () => ({
  useNotifications: jest.fn(),
}));
jest.mock('../hooks/useVariablesContext', () => ({
  useVariablesContext: jest.fn(),
}));

jest.mock('next-intl', () => ({
  useTranslations: jest.fn().mockReturnValue((key: string) => key),
  useFormatter: jest.fn().mockReturnValue((val: string) => val),
  NextIntlClientProvider: ({ children }: { children: React.ReactNode }) => children,
}));

import * as hooks from '../hooks/index';

describe('hooks exports', () => {
  it('should export all hooks', () => {
    expect(hooks).toHaveProperty('useFormState');
    expect(hooks).toHaveProperty('useUrlParams');
    expect(hooks).toHaveProperty('useRestClient');
    expect(hooks).toHaveProperty('useVariablesContext');
    expect(hooks).toHaveProperty('useNotifications');
    expect(hooks).toHaveProperty('useCodeGenerator');

    for (const [, fn] of Object.entries(hooks)) {
      expect(fn).toBeDefined();
    }
  });
});
