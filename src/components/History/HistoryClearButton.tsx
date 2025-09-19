'use client';

import { Button } from '@mui/material';
import { useTranslations } from 'next-intl';
import { startTransition, useActionState, useEffect, useState } from 'react';
import { clearAnalyticsAction } from '@/app/actions';
import { useNotifications } from '@/hooks/useNotifications';
import type { ActionState } from '@/types/types';
import type { FormEvent } from 'react';

const initialState: ActionState = {
  errorMessage: null,
};

export default function HistoryClearButton() {
  const [state, formAction, pending] = useActionState(clearAnalyticsAction, initialState);
  const [hasErrorBeenShown, setHasErrorBeenShown] = useState(false);
  const { showError } = useNotifications();
  const t = useTranslations('HistoryPage');

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    startTransition(() => {
      formAction();
      setHasErrorBeenShown(false);
    });
  };

  useEffect(() => {
    if (!pending && state.errorMessage && !hasErrorBeenShown) {
      showError(state.errorMessage);
      setHasErrorBeenShown(true);
    }
  }, [state.errorMessage, hasErrorBeenShown, showError, pending]);

  return (
    <form onSubmit={onSubmit}>
      <Button type="submit" variant="contained" disabled={pending} color="error">
        {t('clearHistory')}
      </Button>
    </form>
  );
}
