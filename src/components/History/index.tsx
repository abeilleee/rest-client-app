import AnalyticsDashboard from './AnalyticsDashboard';
import HistoryClearButton from './HistoryClearButton';
import HistoryContainer from './HistoryContainer';
import HistoryEmptyState from './HistoryEmptyState';
import HistoryHeader from './HistoryHeader';
import HistoryTable from './HistoryTable';
import type { AnalyticsTableData } from '@/types/types';

export type HistoryPageProps = {
  history: AnalyticsTableData<string>[];
};

export default function HistoryPage({ history }: HistoryPageProps) {
  return (
    <HistoryContainer>
      {history.length > 0 ? (
        <>
          <HistoryHeader />
          <AnalyticsDashboard data={history} />
          <HistoryTable rows={history} />
          <HistoryClearButton />
        </>
      ) : (
        <HistoryEmptyState />
      )}
    </HistoryContainer>
  );
}
