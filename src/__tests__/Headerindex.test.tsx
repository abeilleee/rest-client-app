import { render, screen } from '@testing-library/react';
import Header from '../components/Header/index';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

jest.mock('../hooks/useNotifications', () => ({
  useNotifications: () => ({ showError: jest.fn() }),
}));

jest.mock('../hooks/useSignOutRedirect', () => ({
  useSignOutRedirect: jest.fn(),
}));

jest.mock('../i18n/navigation', () => ({
  useRouter: () => ({ push: jest.fn(), refresh: jest.fn() }),
}));

jest.mock('../utils/supabase/client', () => ({
  createClient: () => ({
    auth: { signOut: jest.fn() },
  }),
}));

jest.mock('../app/actions', () => ({
  signOut: jest.fn(),
}));

jest.mock('../components/Header/LocaleSelector', () => ({
  __esModule: true,
  default: () => <div data-testid="locale-selector" />,
}));

describe('Header', () => {
  it('renders sign in/up buttons when not authenticated', () => {
    render(<Header isAuth={false} />);
    expect(screen.getByText('signIn')).toBeInTheDocument();
    expect(screen.getByText('signUp')).toBeInTheDocument();
  });

  it('renders client/history/variables buttons when authenticated', () => {
    render(<Header isAuth={true} />);
    expect(screen.getByText('client')).toBeInTheDocument();
    expect(screen.getByText('history')).toBeInTheDocument();
    expect(screen.getByText('variables')).toBeInTheDocument();
  });
});
