import { render, screen, fireEvent } from '@testing-library/react';
import VariablesHeader from '../components/Variables/VariablesHeader';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

describe('VariablesHeader', () => {
  it('renders title, subtitle and add button', () => {
    render(<VariablesHeader />);

    expect(screen.getByText('headerTitle')).toBeInTheDocument();
    expect(screen.getByText('headerSubtitle')).toBeInTheDocument();
    expect(screen.getByText('addButton')).toBeInTheDocument();
  });

  it('calls onAdd when add button is clicked', () => {
    const onAddMock = jest.fn();
    render(<VariablesHeader onAdd={onAddMock} />);

    fireEvent.click(screen.getByText('addButton'));
    expect(onAddMock).toHaveBeenCalledTimes(1);
  });
});
