import { render, screen, fireEvent } from '@testing-library/react';
import VariablesTable from '../components/Variables/VariablesTable';
import type { Variable } from '@/types/types';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

describe('VariablesTable', () => {
  const variables: Variable[] = [
    { key: 'API_KEY', value: '123' },
    { key: 'SECRET', value: 'abc' },
  ];

  it('renders table headers and variables', () => {
    render(<VariablesTable variables={variables} />);

    expect(screen.getByText('key')).toBeInTheDocument();
    expect(screen.getByText('value')).toBeInTheDocument();
    expect(screen.getByText('actions')).toBeInTheDocument();

    expect(screen.getByText('API_KEY')).toBeInTheDocument();
    expect(screen.getByText('123')).toBeInTheDocument();
    expect(screen.getByText('SECRET')).toBeInTheDocument();
    expect(screen.getByText('abc')).toBeInTheDocument();
  });

  it('calls onEdit when edit button clicked', () => {
    const mockOnEdit = jest.fn();
    render(<VariablesTable variables={variables} onEdit={mockOnEdit} />);

    const editButtons = screen.getAllByRole('button', { name: /edit/i });
    fireEvent.click(editButtons[0]);

    expect(mockOnEdit).toHaveBeenCalledWith(variables[0]);
  });

  it('calls onDelete when delete button clicked', () => {
    const mockOnDelete = jest.fn();
    render(<VariablesTable variables={variables} onDelete={mockOnDelete} />);

    const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
    fireEvent.click(deleteButtons[0]);

    expect(mockOnDelete).toHaveBeenCalledWith(variables[0]);
  });

  it('filters variables by search input', () => {
    render(<VariablesTable variables={variables} />);
    const searchInput = screen.getByPlaceholderText('searchPlaceholder');
    fireEvent.change(searchInput, { target: { value: 'API' } });

    expect(screen.getByText('API_KEY')).toBeInTheDocument();
    expect(screen.queryByText('SECRET')).toBeNull();
  });

  it('sorts variables when header clicked', () => {
    render(<VariablesTable variables={variables} />);
    const keyHeader = screen.getByText('key');
    fireEvent.click(keyHeader);

    expect(screen.getByText('API_KEY')).toBeInTheDocument();
    expect(screen.getByText('SECRET')).toBeInTheDocument();
  });
});
