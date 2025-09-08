import { Typography, Stack } from '@mui/material';
import { getTranslations } from 'next-intl/server';
import type { AuthPageProps } from './';

export default async function AuthHeader({ mode }: AuthPageProps) {
  const t = await getTranslations('Auth.AuthHeader');

  const title = t(`${mode}Title`);
  const subtitle = t(`${mode}Subtitle`);

  return (
    <Stack textAlign="center" gap={2}>
      <Typography variant="h4" component="h1">
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {subtitle}
      </Typography>
    </Stack>
  );
}
