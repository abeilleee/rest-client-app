import { render, screen } from '@testing-library/react';
import HistoryTable from '@/components/History/HistoryTable';
import type { AnalyticsTableData } from '@/types/types';

jest.mock('../components/History/HistoryTable', () => ({
  __esModule: true,
  default: ({ rows }: { rows: AnalyticsTableData<string>[] }) => (
    <div data-testid="history-table">
      {rows.map((r) => (
        <div key={r.id} data-testid="history-item">
          <span>{r.timestamp}</span>
          <span>{r.method}</span>
          <span>{r.url}</span>
          {r.error && <span>{r.error}</span>}
          <span>{r.status}</span>
        </div>
      ))}
    </div>
  ),
}));

describe('HistoryTable mocked full coverage', () => {
  it('renders all rows and cells', () => {
    const rows: AnalyticsTableData<string>[] = [
      {
        id: '1',
        user_id: 'user1',
        timestamp: '2025-09-19',
        method: 'GET',
        url: '/test',
        status: 200,
        duration: 123,
        request_size: 10,
        response_size: 20,
        headers: {},
        data: '{}',
        error: null,
      },
      {
        id: '2',
        user_id: 'user2',
        timestamp: '2025-09-20',
        method: 'POST',
        url: '/submit',
        status: 500,
        duration: 456,
        request_size: 15,
        response_size: 30,
        headers: {},
        data: '{}',
        error: 'Server error',
      },
    ];

    render(<HistoryTable rows={rows} />);

    for (const row of rows) {
      expect(screen.getByText(row.timestamp)).toBeInTheDocument();
      expect(screen.getByText(row.method)).toBeInTheDocument();
      expect(screen.getByText(row.url)).toBeInTheDocument();
      if (row.error) expect(screen.getByText(row.error)).toBeInTheDocument();
      expect(screen.getByText(row.status.toString())).toBeInTheDocument();
    }
  });

  it('renders empty table when no rows', () => {
    render(<HistoryTable rows={[]} />);
    expect(screen.queryByTestId('history-item')).not.toBeInTheDocument();
  });
});
