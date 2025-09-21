import { render, screen, fireEvent } from '@testing-library/react';
import VariableDialog from '../components/Variables/VariableDialog';

const mockOnClose = jest.fn();
const mockOnSave = jest.fn();

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

describe('VariableDialog', () => {
  beforeEach(() => {
    mockOnClose.mockClear();
    mockOnSave.mockClear();
  });

  it('renders dialog with add mode', () => {
    render(<VariableDialog open={true} onClose={mockOnClose} onSave={mockOnSave} />);

    expect(screen.getByText('addButton')).toBeInTheDocument();
    expect(screen.getByLabelText('key')).toBeInTheDocument();
    expect(screen.getByLabelText('value')).toBeInTheDocument();
    expect(screen.getByText('cancelButton')).toBeInTheDocument();
    expect(screen.getByText('saveButton')).toBeInTheDocument();
  });

  it('calls onClose when cancel is clicked', () => {
    render(<VariableDialog open={true} onClose={mockOnClose} onSave={mockOnSave} />);
    fireEvent.click(screen.getByText('cancelButton'));
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('calls onSave and onClose when save is clicked with valid input', () => {
    render(<VariableDialog open={true} onClose={mockOnClose} onSave={mockOnSave} />);

    fireEvent.change(screen.getByLabelText('key'), { target: { value: 'API_URL' } });
    fireEvent.change(screen.getByLabelText('value'), { target: { value: 'http://localhost' } });

    fireEvent.click(screen.getByText('saveButton'));
    expect(mockOnSave).toHaveBeenCalledWith({ key: 'API_URL', value: 'http://localhost' });
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('prefills fields in edit mode', () => {
    render(
      <VariableDialog
        open={true}
        onClose={mockOnClose}
        onSave={mockOnSave}
        variableToEdit={{ key: 'TOKEN', value: '123' }}
      />,
    );

    expect(screen.getByLabelText('key')).toHaveValue('TOKEN');
    expect(screen.getByLabelText('value')).toHaveValue('123');
    expect(screen.getByText('editButton')).toBeInTheDocument();
  });
});
