import { Container, Paper } from '@mui/material';
import AnalyticsSection from './AnalyticsSection';
import HistoryEmptyState from './HistoryEmptyState';
import HistoryHeader from './HistoryHeader';
import HistoryList from './HistoryList';
import { mockRequests } from './mockRequests';

const HistoryContainer = () => {
  return (
    <Container
      maxWidth="lg"
      sx={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', p: 4, flex: 1 }}
    >
      <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 3, flex: 1 }}>
        <HistoryHeader />
        {mockRequests.length ? <HistoryList requests={mockRequests} /> : <HistoryEmptyState />}
        <AnalyticsSection />
      </Paper>
    </Container>
  );
};

export default HistoryContainer;
