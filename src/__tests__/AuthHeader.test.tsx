import { render } from '@testing-library/react';
import AuthHeader from '../components/Auth/AuthHeader';
import type { AuthPageProps } from '../components/Auth/';

jest.mock('next-intl/server', () => ({
  getTranslations: (ns: string): Promise<(key: string) => string> => Promise.resolve((key: string) => `${ns}.${key}`),
}));

describe('AuthHeader', () => {
  it('renders title and subtitle for signIn mode', async () => {
    const props: AuthPageProps = { mode: 'signIn' };

    const { findByText } = render(await AuthHeader(props));

    expect(await findByText('Auth.AuthHeader.signInTitle')).toBeInTheDocument();
    expect(await findByText('Auth.AuthHeader.signInSubtitle')).toBeInTheDocument();
  });

  it('renders title and subtitle for signUp mode', async () => {
    const props: AuthPageProps = { mode: 'signUp' };

    const { findByText } = render(await AuthHeader(props));

    expect(await findByText('Auth.AuthHeader.signUpTitle')).toBeInTheDocument();
    expect(await findByText('Auth.AuthHeader.signUpSubtitle')).toBeInTheDocument();
  });
});
