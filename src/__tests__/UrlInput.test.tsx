import { render, screen, fireEvent } from '@testing-library/react';
import UrlInput from '../components/Client/UrlInput';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

describe('UrlInput', () => {
  it('renders with initial value', () => {
    render(<UrlInput value="https://example.com" onChange={() => {}} />);
    const input = screen.getByLabelText('urlLabel');
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue('https://example.com');
  });

  it('calls onChange when input changes', () => {
    const handleChange = jest.fn();
    render(<UrlInput value="" onChange={handleChange} />);

    const input = screen.getByLabelText('urlLabel');
    fireEvent.change(input, { target: { value: 'https://new-url.com' } });

    expect(handleChange).toHaveBeenCalledWith('https://new-url.com');
  });

  it('shows error message when input is empty', () => {
    render(<UrlInput value="" onChange={() => {}} />);
    const input = screen.getByLabelText('urlLabel');

    fireEvent.change(input, { target: { value: ' ' } });

    expect(screen.getByText('errorMsg')).toBeInTheDocument();
  });

  it('does not show error message for non-empty input', () => {
    render(<UrlInput value="https://example.com" onChange={() => {}} />);
    expect(screen.queryByText('errorMsg')).toBeNull();
  });
});
