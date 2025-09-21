import { render, screen, fireEvent } from '@testing-library/react';
import { useVariablesContext } from '@/hooks/useVariablesContext';
import VariablesContainer from '../components/Variables/VariablesContainer';
import type { Variable } from '../types/types';

jest.mock('../hooks/useVariablesContext');

jest.mock('../components/Variables/VariablesHeader', () => ({
  __esModule: true,
  default: ({ onAdd }: { onAdd: () => void }) => (
    <button onClick={onAdd} data-testid="add-button">
      Add
    </button>
  ),
}));

jest.mock('../components/Variables/VariablesTable', () => ({
  __esModule: true,
  default: ({
    variables,
    onEdit,
    onDelete,
  }: {
    variables: Variable[];
    onEdit: (v: Variable) => void;
    onDelete: (v: Variable) => void;
  }) => (
    <div data-testid="variables-table">
      {variables.map((v) => (
        <div key={v.key}>
          <span>{v.key}</span>
          <button
            onClick={() => {
              onEdit(v);
            }}
          >
            Edit
          </button>
          <button
            onClick={() => {
              onDelete(v);
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  ),
}));

jest.mock('../components/Variables/VariablesEmptyState', () => ({
  __esModule: true,
  default: ({ onAdd }: { onAdd: () => void }) => (
    <button onClick={onAdd} data-testid="empty-add">
      Add Empty
    </button>
  ),
}));

jest.mock('../components/Variables/VariableDialog', () => ({
  __esModule: true,
  default: ({ open }: { open: boolean }) => (open ? <div data-testid="variable-dialog" /> : null),
}));

jest.mock('../components/Variables/DeleteConfirmDialog', () => ({
  __esModule: true,
  default: ({ open }: { open: boolean }) => (open ? <div data-testid="delete-dialog" /> : null),
}));

describe('VariablesContainer', () => {
  const mockAddVariable = jest.fn();
  const mockUpdateVariable = jest.fn();
  const mockRemoveVariable = jest.fn();

  const mockContext = {
    variables: [] as Variable[],
    addVariable: mockAddVariable,
    updateVariable: mockUpdateVariable,
    removeVariable: mockRemoveVariable,
    loading: false,
  };

  beforeEach(() => {
    (useVariablesContext as jest.Mock).mockReturnValue({ ...mockContext });
    jest.clearAllMocks();
  });

  it('renders loading state', () => {
    (useVariablesContext as jest.Mock).mockReturnValue({ ...mockContext, loading: true });
    render(<VariablesContainer />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('renders empty state when no variables', () => {
    render(<VariablesContainer />);
    expect(screen.getByTestId('empty-add')).toBeInTheDocument();
  });

  it('renders variables table when variables exist', () => {
    const variables = [{ key: 'API_KEY', value: '123' }];
    (useVariablesContext as jest.Mock).mockReturnValue({ ...mockContext, variables });
    render(<VariablesContainer />);
    expect(screen.getByTestId('variables-table')).toBeInTheDocument();
    expect(screen.getByText('API_KEY')).toBeInTheDocument();
  });

  it('opens VariableDialog when Add button clicked', () => {
    render(<VariablesContainer />);
    fireEvent.click(screen.getByTestId('add-button'));
    expect(screen.getByTestId('variable-dialog')).toBeInTheDocument();
  });

  it('opens delete dialog when Delete button clicked', () => {
    const variables = [{ key: 'API_KEY', value: '123' }];
    (useVariablesContext as jest.Mock).mockReturnValue({ ...mockContext, variables });
    render(<VariablesContainer />);
    fireEvent.click(screen.getByText('Delete'));
    expect(screen.getByTestId('delete-dialog')).toBeInTheDocument();
  });
});
