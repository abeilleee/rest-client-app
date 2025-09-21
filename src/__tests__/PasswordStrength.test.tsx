import { render, screen } from '@testing-library/react';
import PasswordStrength from '../components/Auth/PasswordStrength';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

describe('PasswordStrength', () => {
  it('renders all rules with correct icons for a weak password', () => {
    render(<PasswordStrength password="a1" />);

    expect(screen.getByText('rules.minLength')).toBeInTheDocument();
    expect(screen.getByText('rules.hasLetter')).toBeInTheDocument();
    expect(screen.getByText('rules.hasDigit')).toBeInTheDocument();
    expect(screen.getByText('rules.hasSpecial')).toBeInTheDocument();

    expect(screen.getAllByTestId('CheckCircleIcon').length).toBe(2);
  });

  it('renders all rules with correct icons for a strong password', () => {
    render(<PasswordStrength password="Abc123!@" />);

    expect(screen.getAllByTestId('CheckCircleIcon').length).toBe(4);
  });
});
