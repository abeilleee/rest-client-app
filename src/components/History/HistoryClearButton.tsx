'use client';

import { Button } from '@mui/material';
import { useTranslations } from 'next-intl';
import { startTransition, useActionState, useEffect } from 'react';
import { clearAnalyticsAction } from '@/app/actions';
import { useNotifications } from '@/hooks/useNotifications';
import type { SignState } from '@/types/types';
import type { FormEvent } from 'react';

const initialState: SignState = {
  error: null,
};

export default function HistoryClearButton() {
  const [state, formAction, pending] = useActionState(clearAnalyticsAction, initialState);
  const { showError } = useNotifications();
  const t = useTranslations('HistoryPage');

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    startTransition(() => {
      formAction();
    });
  };

  useEffect(() => {
    if (state.error?.message) {
      showError(state.error.message);
    }
  }, [showError, state.error?.message]);

  return (
    <form onSubmit={onSubmit}>
      <Button type="submit" variant="contained" disabled={pending} color="error">
        {t('clearHistory')}
      </Button>
    </form>
  );
}
