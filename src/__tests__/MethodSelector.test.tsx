import { render, screen, fireEvent } from '@testing-library/react';
import { METHODS } from '../components/Client/constants';
import MethodSelector from '../components/Client/MethodSelector';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

describe('MethodSelector', () => {
  const onChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders with the correct value', () => {
    render(<MethodSelector value={METHODS.GET} onChange={onChange} />);
    expect(screen.getByDisplayValue(METHODS.GET)).toBeInTheDocument();
  });

  it('calls onChange when a new method is selected', () => {
    render(<MethodSelector value={METHODS.GET} onChange={onChange} />);

    fireEvent.mouseDown(screen.getByRole('combobox'));

    const postOption = screen.getByText(METHODS.POST);
    fireEvent.click(postOption);

    expect(onChange).toHaveBeenCalledWith(METHODS.POST);
  });
});
