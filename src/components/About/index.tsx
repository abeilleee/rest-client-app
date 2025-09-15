'use client';
import { Container, Typography, Box, Avatar, Link as MuiLink, CardContent } from '@mui/material';
import { useTranslations } from 'next-intl';

interface TeamMember {
  name: string;
  role: string;
  github: string;
  photo: string;
  bio: string;
  contributions: string[];
}

interface Props {
  members: TeamMember[];
}

export default function AboutUs({ members }: Props) {
  const t = useTranslations('Team');

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        {t('title')}
      </Typography>

      <Box display="flex" flexWrap="wrap" justifyContent="center" alignItems="stretch" gap={4} mt={4}>
        {members.map((member) => (
          <Box
            key={member.name}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
              p: 3,
              flex: '1 1 320px',
              maxWidth: 380,
              minHeight: 460,
              border: '1px solid',
              borderColor: 'primary.main',
              borderRadius: 2,
              backgroundColor: 'background.paper',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: '0 10px 20px rgba(0,0,0,0.15)',
              },
            }}
          >
            <Avatar
              src={member.photo}
              alt={member.name}
              sx={{ width: 100, height: 100, mb: 2, border: '2px solid #1976d2' }}
            />
            <Typography variant="h6" sx={{ fontWeight: '600' }}>
              {member.name}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 1 }}>
              {member.role}
            </Typography>
            <MuiLink
              href={member.github}
              target="_blank"
              rel="noopener noreferrer"
              underline="hover"
              sx={{ mt: 1, fontWeight: 'bold', color: 'primary.main' }}
            >
              {t('gitHubProfile')}
            </MuiLink>
            <CardContent sx={{ mt: 2, px: 0 }}>
              <Typography variant="body2" sx={{ mb: 1 }}>
                {member.bio}
              </Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                {t('contributionsTitle')}
              </Typography>
              <ul style={{ textAlign: 'left', paddingLeft: 20, margin: 0 }}>
                {member.contributions.map((c, cIndex) => (
                  <li key={cIndex}>
                    <Typography variant="body2">{c}</Typography>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Box>
        ))}
      </Box>

      <Box mt={8} textAlign="center">
        <Typography variant="h5" gutterBottom>
          {t('collaborationTitle')}
        </Typography>
        <Typography maxWidth="md" mx="auto">
          {t('collaborationText')}
        </Typography>
      </Box>
    </Container>
  );
}
