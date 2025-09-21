import { render, screen } from '@testing-library/react';
import HistoryAndAnaliticsPage from '@/app/[locale]/(private)/history/page';

type AnalyticsItem = { id: number; name: string };

jest.mock('../components/History', () => {
  const Mock = ({ history }: { history: AnalyticsItem[] }) => (
    <div data-testid="history-page">History Mock: {history[0].name}</div>
  );
  Mock.displayName = 'HistoryPageMock';
  return Mock;
});

jest.mock('../utils/supabase/analytics', () => ({
  getAnalytics: jest.fn().mockResolvedValue([{ id: 1, name: 'Test Request' }]),
}));

describe('HistoryAndAnaliticsPage', () => {
  it('renders history page with data', async () => {
    render(await HistoryAndAnaliticsPage());

    const historyElement = await screen.findByTestId('history-page');
    expect(historyElement).toBeInTheDocument();
    expect(historyElement).toHaveTextContent('Test Request');
  });
});
