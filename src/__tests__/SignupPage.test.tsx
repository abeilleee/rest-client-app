import { render, screen } from '@testing-library/react';
import SignUpPage from '../app/[locale]/(auth)/signup/page';

jest.mock('../components/Auth', () => ({
  __esModule: true,
  default: ({ mode }: { mode: string }) => <div>AuthPage {mode}</div>,
}));

test('SignUpPage renders AuthPage', () => {
  render(<SignUpPage />);
  expect(screen.getByText('AuthPage signUp')).toBeInTheDocument();
});
