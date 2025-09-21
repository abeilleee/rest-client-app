import { render, screen } from '@testing-library/react';
import PasswordField from '../components/Auth/PasswordField';

jest.mock('../components/Auth/PasswordStrength', () => {
  const MockPasswordStrength = () => <div>strength</div>;
  return MockPasswordStrength;
});

describe('PasswordField', () => {
  const mockRegister = { name: 'password', onChange: jest.fn(), onBlur: jest.fn(), ref: jest.fn() };

  it('renders input with label', () => {
    render(<PasswordField label="Password" register={mockRegister} showStrength={false} />);
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  it('shows password strength when enabled', () => {
    render(<PasswordField label="Password" register={mockRegister} showStrength={true} password="Test123!" />);
    expect(screen.getByText(/strength/i)).toBeInTheDocument();
  });
});
