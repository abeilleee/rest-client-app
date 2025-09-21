import { render, screen, fireEvent } from '@testing-library/react';
import LocaleSelector from '../components/Header/LocaleSelector';

jest.mock('next-intl', () => ({
  useLocale: jest.fn(() => 'en'),
}));

const replaceMock = jest.fn();
jest.mock('../i18n/navigation', () => ({
  useRouter: () => ({ replace: replaceMock }),
  usePathname: () => '/current-path',
}));

describe('LocaleSelector', () => {
  beforeEach(() => {
    replaceMock.mockClear();
  });

  it('renders locale buttons with correct initial value', () => {
    render(<LocaleSelector />);

    const enButton = screen.getByRole('button', { name: /english/i });
    const ruButton = screen.getByRole('button', { name: /russian/i });

    expect(enButton).toHaveAttribute('aria-pressed', 'true');
    expect(ruButton).toHaveAttribute('aria-pressed', 'false');
  });

  it('changes locale when a button is clicked', () => {
    render(<LocaleSelector />);

    const ruButton = screen.getByRole('button', { name: /russian/i });
    fireEvent.click(ruButton);

    expect(replaceMock).toHaveBeenCalledWith('/current-path', { locale: 'ru' });
  });
});
