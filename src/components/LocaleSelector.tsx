'use client';

import { ToggleButtonGroup, ToggleButton } from '@mui/material';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '../i18n/navigation';
import type { Locale } from 'next-intl';
import type { MouseEvent } from 'react';

export default function LocaleSelector() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const changeLocale = (newLocale: Locale) => {
    router.replace(pathname, { locale: newLocale });
  };

  const handleLocaleChange = (_event: MouseEvent<HTMLElement>, newLocale: Locale) => {
    changeLocale(newLocale);
  };

  return (
    <ToggleButtonGroup size="small" value={locale} exclusive onChange={handleLocaleChange}>
      <ToggleButton value="en" aria-label="english">
        EN
      </ToggleButton>
      <ToggleButton value="ru" aria-label="russian">
        RU
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
