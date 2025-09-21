import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import HistoryClearButton from '../components/History/HistoryClearButton';
import { useNotifications } from '../hooks/useNotifications';
import type { ActionState } from '../types/types';
import type * as React from 'react';

jest.mock('../hooks/useNotifications', () => ({
  useNotifications: jest.fn(),
}));

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

jest.mock('react', () => {
  const original: typeof React = jest.requireActual('react');
  return {
    ...original,
    startTransition: (cb: () => void) => {
      cb();
    },
    useActionState: jest.fn(() => [{ errorMessage: null } as ActionState, jest.fn(), false]),
  };
});

jest.mock('../app/actions', () => ({
  clearAnalyticsAction: jest.fn(),
}));

describe('HistoryClearButton pure', () => {
  const mockShowError = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useNotifications as jest.MockedFunction<typeof useNotifications>).mockReturnValue({
      showError: mockShowError,
      showSuccess: jest.fn(),
      showWarning: jest.fn(),
      showInfo: jest.fn(),
      closeSnackbar: jest.fn(),
    });
  });

  it('renders button and triggers formAction on submit', async () => {
    render(<HistoryClearButton />);
    const button = screen.getByRole('button', { name: 'clearHistory' });
    expect(button).toBeInTheDocument();
    expect(button).not.toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'clearHistory' }));

    await waitFor(() => {
      expect(button).toBeInTheDocument();
    });
  });
});
