import { render, screen } from '@testing-library/react';
import HistoryEmptyState from '../components/History/HistoryEmptyState';
import type { ReactElement } from 'react';

jest.mock('next-intl/server', () => ({
  getTranslations: jest.fn().mockResolvedValue((key: string) => key),
  getLocale: jest.fn().mockResolvedValue('en'),
}));

describe('HistoryEmptyState', () => {
  it('renders all elements with translated text', async () => {
    const Component: Promise<ReactElement> = HistoryEmptyState();
    const { container } = render(await Component);

    expect(container.querySelector('svg')).toBeInTheDocument();

    expect(screen.getByText('emptyTitle')).toBeInTheDocument();
    expect(screen.getByText('emptyMessage')).toBeInTheDocument();
    expect(screen.getByText('emptyButton')).toBeInTheDocument();

    const link = screen.getByRole('link', { name: 'emptyButton' });
    expect(link).toHaveAttribute('href', '/en/client');
  });
});
