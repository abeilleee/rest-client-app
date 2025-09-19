'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Stack, Button, TextField } from '@mui/material';
import { useTranslations } from 'next-intl';
import { startTransition, useActionState, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNotifications } from '@/hooks/useNotifications';
import { createClient } from '@/utils/supabase/client';
import { signScheme } from '@/utils/validation';
import PasswordField from './PasswordField';
import type { AuthPageProps } from './';
import type { ActionState } from '@/types/types';
import type { SignFormData } from '@/utils/validation';

type AuthFormProps = {
  formAction: (prevState: ActionState, formData: FormData) => Promise<ActionState>;
} & AuthPageProps;

const initialState: ActionState = {
  errorMessage: null,
};

export default function AuthForm({ mode, formAction }: AuthFormProps) {
  const [state, formActionUse, pending] = useActionState(formAction, initialState);
  const [hasErrorBeenShown, setHasErrorBeenShown] = useState(false);
  const t = useTranslations('Auth.AuthForm');
  const { showError } = useNotifications();
  const {
    watch,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignFormData>({
    resolver: zodResolver(signScheme),
    mode: 'onSubmit',
  });

  const password = watch('password') || '';

  const supabase = createClient();

  const onSubmit = async (data: SignFormData) => {
    if (mode === 'signIn') {
      await supabase.auth.signInWithPassword(data);
    } else {
      await supabase.auth.signUp(data);
    }

    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });
    startTransition(() => {
      formActionUse(formData);
      setHasErrorBeenShown(false);
    });
  };

  useEffect(() => {
    if (!pending && state.errorMessage && !hasErrorBeenShown) {
      if (state.errorMessage === 'Invalid login credentials') showError(t('invalidCredentials'));
      else if (state.errorMessage === 'User already registered') showError(t('alreadyRegistered'));
      else showError(state.errorMessage);
      setHasErrorBeenShown(true);
    }
  }, [state.errorMessage, hasErrorBeenShown, showError, pending, t]);

  return (
    <Stack
      component="form"
      noValidate
      autoComplete="off"
      gap={6}
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
    >
      <Stack gap={2}>
        <TextField
          fullWidth
          label={t('email')}
          {...register('email')}
          error={!!errors.email}
          helperText={!!errors.email && t('errors.email')}
        />
        <PasswordField
          label={t('password')}
          register={register('password')}
          error={!!errors.password}
          helperText={t('errors.password')}
          showStrength={mode === 'signUp'}
          password={password}
        />
      </Stack>
      <Stack gap={2}>
        <Button type="submit" disabled={pending} variant="contained" fullWidth>
          {t(mode)}
        </Button>
      </Stack>
    </Stack>
  );
}
