import { render, screen } from '@testing-library/react';
import * as nextIntl from 'next-intl/server';
import AuthFooterComponent from '../components/Auth/AuthFooter';

jest.mock('next-intl/server', () => ({
  getLocale: jest.fn(),
  getTranslations: jest.fn(),
}));

describe('AuthFooter', () => {
  const locale = 'en';
  const translations = {
    noAccount: 'No account?',
    signUp: 'Sign up',
    haveAccount: 'Already have an account?',
    signIn: 'Sign in',
  };

  beforeEach(() => {
    (nextIntl.getLocale as jest.Mock).mockResolvedValue(locale);
    (nextIntl.getTranslations as unknown as jest.Mock).mockResolvedValue(
      (key: keyof typeof translations) => translations[key],
    );
  });

  it('renders sign-in footer', async () => {
    const content = await AuthFooterComponent({ mode: 'signIn' });
    render(content);

    expect(screen.getByText(translations.noAccount)).toBeInTheDocument();
    const link = screen.getByRole('link', { name: translations.signUp });
    expect(link).toHaveAttribute('href', `/${locale}/signup`);
  });

  it('renders sign-up footer', async () => {
    const content = await AuthFooterComponent({ mode: 'signUp' });
    render(content);

    expect(screen.getByText(translations.haveAccount)).toBeInTheDocument();
    const link = screen.getByRole('link', { name: translations.signIn });
    expect(link).toHaveAttribute('href', `/${locale}/signin`);
  });
});
