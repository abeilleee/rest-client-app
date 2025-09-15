'use client';

import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useTranslations } from 'next-intl';
import { METHODS } from './constants';
import type { HttpMethod } from '@/types';
import type { SelectChangeEvent } from '@mui/material';

type MethodSelectorProps = {
  value: HttpMethod;
  onChange: (method: HttpMethod) => void;
};

export default function MethodSelector({ value, onChange }: MethodSelectorProps) {
  const t = useTranslations('ClientPage');

  const handleChange = (event: SelectChangeEvent) => {
    const currentMethod = event.target.value as HttpMethod;
    onChange(currentMethod);
  };

  return (
    <FormControl>
      <InputLabel htmlFor="method">{t('methodLabel')}</InputLabel>
      <Select
        labelId="method"
        defaultValue={METHODS.GET}
        value={value}
        label={t('methodLabel')}
        onChange={handleChange}
        sx={{ width: 130, maxWidth: '100%' }}
      >
        {Object.values(METHODS).map((method) => (
          <MenuItem key={method} value={method}>
            {method}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
