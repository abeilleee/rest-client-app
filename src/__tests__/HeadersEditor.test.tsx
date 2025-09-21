import { render, screen, fireEvent } from '@testing-library/react';
import HeadersEditor from '../components/Client/HeadersEditor';
import type { Header } from '../components/Client/HeadersEditor';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

describe('HeadersEditor', () => {
  const mockHeaders: Header[] = [
    { id: '1', key: 'Content-Type', value: 'application/json' },
    { id: '2', key: 'Authorization', value: 'Bearer token' },
  ];

  const onAddHeader = jest.fn();
  const onUpdateHeader = jest.fn();
  const onDeleteHeader = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders headers and buttons', () => {
    render(
      <HeadersEditor
        headers={mockHeaders}
        onAddHeader={onAddHeader}
        onUpdateHeader={onUpdateHeader}
        onDeleteHeader={onDeleteHeader}
      />,
    );

    expect(screen.getByText('headersTitle')).toBeInTheDocument();
    expect(screen.getByText('addHeader')).toBeInTheDocument();

    mockHeaders.forEach((header) => {
      expect(screen.getByDisplayValue(header.key)).toBeInTheDocument();
      expect(screen.getByDisplayValue(header.value)).toBeInTheDocument();
    });
  });

  it('calls onAddHeader when Add Header button is clicked', () => {
    render(
      <HeadersEditor
        headers={mockHeaders}
        onAddHeader={onAddHeader}
        onUpdateHeader={onUpdateHeader}
        onDeleteHeader={onDeleteHeader}
      />,
    );

    fireEvent.click(screen.getByText('addHeader'));
    expect(onAddHeader).toHaveBeenCalledTimes(1);
  });

  it('calls onUpdateHeader when key or value changes', () => {
    render(
      <HeadersEditor
        headers={mockHeaders}
        onAddHeader={onAddHeader}
        onUpdateHeader={onUpdateHeader}
        onDeleteHeader={onDeleteHeader}
      />,
    );

    const keyInput = screen.getByDisplayValue('Content-Type');
    fireEvent.change(keyInput, { target: { value: 'Accept' } });
    expect(onUpdateHeader).toHaveBeenCalledWith('1', 'key', 'Accept');

    const valueInput = screen.getByDisplayValue('application/json');
    fireEvent.change(valueInput, { target: { value: 'text/plain' } });
    expect(onUpdateHeader).toHaveBeenCalledWith('1', 'value', 'text/plain');
  });

  it('calls onDeleteHeader when delete button is clicked', () => {
    render(
      <HeadersEditor
        headers={mockHeaders}
        onAddHeader={onAddHeader}
        onUpdateHeader={onUpdateHeader}
        onDeleteHeader={onDeleteHeader}
      />,
    );

    const deleteButtons = screen
      .getAllByRole('button')
      .filter((btn) => btn.querySelector('svg[data-testid="DeleteOutlinedIcon"]'));

    fireEvent.click(deleteButtons[0]);
    expect(onDeleteHeader).toHaveBeenCalledWith('1');

    fireEvent.click(deleteButtons[1]);
    expect(onDeleteHeader).toHaveBeenCalledWith('2');
  });
});
