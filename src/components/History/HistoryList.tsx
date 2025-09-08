import { List, Paper } from '@mui/material';
import HistoryItem from './HistoryItem';
import type { HistoryRequest } from './mockRequests';

interface HistoryListProps {
  requests: HistoryRequest[];
}

const HistoryList = ({ requests }: HistoryListProps) => (
  <Paper sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
    <List>
      {requests.map((req) => (
        <HistoryItem key={req.id} request={req} />
      ))}
    </List>
  </Paper>
);

export default HistoryList;
