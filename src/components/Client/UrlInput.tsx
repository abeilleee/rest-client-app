'use client';

import { TextField } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

type UrlInputProps = {
  value: string;
  onChange: (url: string) => void;
};

export default function UrlInput({ value, onChange }: UrlInputProps) {
  const [error, setError] = useState(false);
  const t = useTranslations('ClientPage');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newUrl = event.target.value;
    onChange(newUrl);
    setError(!newUrl.trim());
  };

  return (
    <TextField
      fullWidth
      label={t('urlLabel')}
      placeholder={t('urlPlaceholder')}
      value={value}
      onChange={handleChange}
      error={error}
      helperText={error && t('errorMsg')}
      suppressHydrationWarning={true}
    />
  );
}
