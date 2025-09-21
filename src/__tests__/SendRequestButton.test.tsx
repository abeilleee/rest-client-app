import { render, screen, fireEvent } from '@testing-library/react';
import SendRequestButton from '../components/Client/SendRequestButton';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

describe('SendRequestButton', () => {
  const onClick = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders with "send" text and Send icon when not loading', () => {
    render(<SendRequestButton isLoading={false} disabled={false} onClick={onClick} />);

    expect(screen.getByText('send')).toBeInTheDocument();
    expect(screen.getByRole('button')).not.toBeDisabled();
    expect(screen.getByTestId('SendIcon')).toBeInTheDocument();
  });

  it('renders with "sending" text and CircularProgress when loading', () => {
    render(<SendRequestButton isLoading={true} disabled={false} onClick={onClick} />);

    expect(screen.getByText('sending')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeDisabled();
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('is disabled when disabled prop is true', () => {
    render(<SendRequestButton isLoading={false} disabled={true} onClick={onClick} />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('calls onClick when clicked', () => {
    render(<SendRequestButton isLoading={false} disabled={false} onClick={onClick} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
