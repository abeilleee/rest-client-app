import { render, screen, fireEvent } from '@testing-library/react';
import DeleteConfirmDialog from '../components/Variables/DeleteConfirmDialog';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

describe('DeleteConfirmDialog', () => {
  const onClose = jest.fn();
  const onConfirm = jest.fn();

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders dialog when open', () => {
    render(<DeleteConfirmDialog open={true} onClose={onClose} onConfirm={onConfirm} />);

    expect(screen.getByText('deleteDialogTitle')).toBeInTheDocument();
    expect(screen.getByText('deleteDialogText')).toBeInTheDocument();
    expect(screen.getByText('cancelButton')).toBeInTheDocument();
    expect(screen.getByText('deleteButton')).toBeInTheDocument();
  });

  it('does not render dialog when closed', () => {
    render(<DeleteConfirmDialog open={false} onClose={onClose} onConfirm={onConfirm} />);

    expect(screen.queryByText('deleteDialogTitle')).not.toBeInTheDocument();
  });

  it('calls onClose when Cancel button is clicked', () => {
    render(<DeleteConfirmDialog open={true} onClose={onClose} onConfirm={onConfirm} />);

    fireEvent.click(screen.getByText('cancelButton'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onConfirm when Delete button is clicked', () => {
    render(<DeleteConfirmDialog open={true} onClose={onClose} onConfirm={onConfirm} />);

    fireEvent.click(screen.getByText('deleteButton'));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});
