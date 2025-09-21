import { render, screen, fireEvent } from '@testing-library/react';
import VariablesEmptyState from '../components/Variables/VariablesEmptyState';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

describe('VariablesEmptyState', () => {
  it('renders empty state texts and button', () => {
    render(<VariablesEmptyState />);

    expect(screen.getByText('emptyTitle')).toBeInTheDocument();
    expect(screen.getByText('emptyMessage')).toBeInTheDocument();
    expect(screen.getByText('emptyButton')).toBeInTheDocument();
  });

  it('calls onAdd when button is clicked', () => {
    const onAddMock = jest.fn();
    render(<VariablesEmptyState onAdd={onAddMock} />);

    fireEvent.click(screen.getByText('emptyButton'));
    expect(onAddMock).toHaveBeenCalledTimes(1);
  });
});
