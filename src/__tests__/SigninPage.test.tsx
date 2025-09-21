import { render, screen } from '@testing-library/react';
import SignInPage from '../app/[locale]/(auth)/signin/page';

jest.mock('../components/Auth', () => ({
  __esModule: true,
  default: ({ mode }: { mode: string }) => <div>AuthPage {mode}</div>,
}));

test('SignInPage renders AuthPage', () => {
  render(<SignInPage />);
  expect(screen.getByText('AuthPage signIn')).toBeInTheDocument();
});
