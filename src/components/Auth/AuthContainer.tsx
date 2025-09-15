import { Container, Paper } from '@mui/material';
import type { ReactNode } from 'react';

type AuthContainerProps = {
  children: ReactNode;
};

export default function AuthContainer({ children }: AuthContainerProps) {
  return (
    <Container
      component={'main'}
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          width: '100%',
          maxWidth: 400,
        }}
      >
        {children}
      </Paper>
    </Container>
  );
}
