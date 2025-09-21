import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AuthForm from '../components/Auth/AuthForm';
import type { ActionState } from '../types/types';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

jest.mock('../utils/supabase/client', () => ({
  createClient: () => ({
    auth: {
      signInWithPassword: jest.fn().mockResolvedValue({}),
      signUp: jest.fn().mockResolvedValue({}),
    },
  }),
}));

describe('AuthForm', () => {
  const mockFormAction = jest.fn((prevState: ActionState, formData: FormData): Promise<ActionState> => {
    expect(formData).toBeInstanceOf(FormData);
    return Promise.resolve(prevState);
  });

  beforeEach(() => {
    mockFormAction.mockClear();
  });

  it('renders inputs and submit button', () => {
    render(<AuthForm mode="signIn" formAction={mockFormAction} />);

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /signIn/i })).toBeInTheDocument();
  });

  it('submits form with email and password', async () => {
    render(<AuthForm mode="signIn" formAction={mockFormAction} />);

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', { name: /signIn/i });

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'Password123!' } });

    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockFormAction).toHaveBeenCalled();
    });
  });
});
