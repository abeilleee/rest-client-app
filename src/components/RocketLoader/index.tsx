import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import { Box } from '@mui/material';

export default function RocketLoader() {
  return (
    <Box display="flex" alignItems="center" justifyContent="center" height="100%" flexDirection="column" gap={2}>
      <RocketLaunchIcon
        sx={{
          fontSize: 70,
          color: 'primary.main',
          animation: 'pulse 1.5s infinite ease-in-out',
          '@keyframes pulse': {
            '0%': { transform: 'scale(1)' },
            '50%': { transform: 'scale(1.1)' },
            '100%': { transform: 'scale(1)' },
          },
        }}
      />
    </Box>
  );
}
