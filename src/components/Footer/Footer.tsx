'use client';

import GitHubIcon from '@mui/icons-material/GitHub';
import { Box, Container, Typography } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

type Author = {
  name: string;
  github: string;
};

type FooterProps = {
  createdYear?: number | string;
  courseHref?: string;
  logoSrc?: string;
  logoAlt?: string;
};

const Footer = ({
  createdYear = 2025,
  courseHref = 'https://rs.school/courses/reactjs',
  logoSrc = '/rs_school.svg',
  logoAlt = 'Course Logo',
}: FooterProps) => {
  const t = useTranslations('Footer');
  const authors = t.raw('authorsList') as Author[];

  return (
    <Box
      component="footer"
      sx={{
        py: 2,
        mt: 'auto',
        backgroundColor: 'transparent',
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 1,
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 1,
            justifyContent: { xs: 'center', sm: 'flex-start' },
          }}
        >
          <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center' }}>
            {t('authors')}:
          </Box>

          {authors.map((author, index) => (
            <Link
              key={author.github}
              href={author.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              <GitHubIcon fontSize="small" />
              {author.name}
              {index < authors.length - 1 ? ',' : ''}
            </Link>
          ))}
        </Box>

        <Typography variant="subtitle1" sx={{ textAlign: 'center', flex: '1 1 auto' }}>
          © {createdYear}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', sm: 'flex-end' } }}>
          <Link href={courseHref} target="_blank" rel="noopener noreferrer" aria-label="Course page">
            <Image src={logoSrc} alt={logoAlt} width={120} height={36} style={{ objectFit: 'contain' }} />
          </Link>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
