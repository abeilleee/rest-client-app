import { render, screen } from '@testing-library/react';
import HistoryPage from '../components/History/index';
import type { AnalyticsTableData } from '../types';
import type React from 'react';

jest.mock('../components/History/AnalyticsDashboard', () => ({
  __esModule: true,
  default: () => <div>AnalyticsDashboardMock</div>,
}));

jest.mock('../components/History/HistoryClearButton', () => ({
  __esModule: true,
  default: () => <div>HistoryClearButtonMock</div>,
}));

jest.mock('../components/History/HistoryTable', () => ({
  __esModule: true,
  default: () => <div>HistoryTableMock</div>,
}));

jest.mock('../components/History/HistoryHeader', () => ({
  __esModule: true,
  default: () => <div>HistoryHeaderMock</div>,
}));

jest.mock('../components/History/HistoryEmptyState', () => ({
  __esModule: true,
  default: () => <div>HistoryEmptyStateMock</div>,
}));

jest.mock('../components/History/HistoryContainer', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

jest.mock('next-intl', () => ({
  __esModule: true,
  useTranslations: () => (key: string) => key,
  useLocale: () => 'en',
  IntlProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const mockHistory: AnalyticsTableData<string>[] = [
  {
    id: '1',
    user_id: 'user1',
    url: '/test1',
    method: 'GET',
    data: 'some data',
    headers: {},
    status: 200,
    duration: 100,
    request_size: 50,
    response_size: 200,
    error: null,
    timestamp: '2025-09-18T12:00:00Z',
  },
];

describe('HistoryPage', () => {
  it('renders child components when history exists', () => {
    render(<HistoryPage history={mockHistory} />);
    expect(screen.getByText('AnalyticsDashboardMock')).toBeInTheDocument();
    expect(screen.getByText('HistoryClearButtonMock')).toBeInTheDocument();
    expect(screen.getByText('HistoryHeaderMock')).toBeInTheDocument();
    expect(screen.getByText('HistoryTableMock')).toBeInTheDocument();
  });

  it('renders HistoryEmptyState when history is empty', () => {
    render(<HistoryPage history={[]} />);
    expect(screen.getByText('HistoryEmptyStateMock')).toBeInTheDocument();
  });
});
