import { render, screen } from '@testing-library/react';
import HistoryHeader from '../components/History/HistoryHeader';
import type { ReactElement } from 'react';

jest.mock('next-intl/server', () => ({
  getTranslations: jest.fn().mockResolvedValue((key: string) => key),
}));

describe('HistoryHeader', () => {
  it('renders header title and subtitle', async () => {
    const Component: Promise<ReactElement> = HistoryHeader();
    render(await Component);

    expect(screen.getByText('headerTitle')).toBeInTheDocument();

    expect(screen.getByText('headerSubtitle')).toBeInTheDocument();
  });
});
