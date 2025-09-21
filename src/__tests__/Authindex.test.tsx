import { render, screen } from '@testing-library/react';
import AuthPage from '@/components/Auth/index';
import type { AuthMode } from '@/types/types';

jest.mock('../app/actions', () => ({
  signIn: jest.fn(),
  signUp: jest.fn(),
}));

jest.mock('../components/Auth/AuthContainer', () => {
  const Mock = ({ children }: { children: React.ReactNode }) => <div data-testid="auth-container">{children}</div>;
  Mock.displayName = 'AuthContainer';
  return Mock;
});

jest.mock('../components/Auth/AuthHeader', () => {
  const Mock = ({ mode }: { mode: AuthMode }) => <div data-testid="auth-header">{mode}</div>;
  Mock.displayName = 'AuthHeader';
  return Mock;
});

jest.mock('../components/Auth/AuthForm', () => {
  const Mock = ({ mode }: { mode: AuthMode }) => <div data-testid="auth-form">{mode}</div>;
  Mock.displayName = 'AuthForm';
  return Mock;
});

jest.mock('../components/Auth/AuthFooter', () => {
  const Mock = ({ mode }: { mode: AuthMode }) => <div data-testid="auth-footer">{mode}</div>;
  Mock.displayName = 'AuthFooter';
  return Mock;
});

describe('AuthPage', () => {
  const renderComponent = (mode: AuthMode) => {
    render(<AuthPage mode={mode} />);
  };

  it('renders AuthPage in signIn mode', () => {
    renderComponent('signIn');

    expect(screen.getByTestId('auth-container')).toBeInTheDocument();
    expect(screen.getByTestId('auth-header')).toHaveTextContent('signIn');
    expect(screen.getByTestId('auth-form')).toHaveTextContent('signIn');
    expect(screen.getByTestId('auth-footer')).toHaveTextContent('signIn');
  });

  it('renders AuthPage in signUp mode', () => {
    renderComponent('signUp');

    expect(screen.getByTestId('auth-container')).toBeInTheDocument();
    expect(screen.getByTestId('auth-header')).toHaveTextContent('signUp');
    expect(screen.getByTestId('auth-form')).toHaveTextContent('signUp');
    expect(screen.getByTestId('auth-footer')).toHaveTextContent('signUp');
  });
});
