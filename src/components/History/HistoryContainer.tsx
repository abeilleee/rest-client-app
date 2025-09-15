import { Container, Paper } from '@mui/material';
import type { ReactNode } from 'react';

type HystoryContainerProps = {
  children: ReactNode;
};

export default function HistoryContainer({ children }: HystoryContainerProps) {
  return (
    <Container
      component={'main'}
      maxWidth="xl"
      sx={{
        p: 4,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'stretch',
        flex: 1,
      }}
    >
      <Paper
        elevation={2}
        sx={{
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          width: '100%',
        }}
      >
        {children}
      </Paper>
    </Container>
  );
}
