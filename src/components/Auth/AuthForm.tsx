'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Stack, Button, TextField, Snackbar, Alert } from '@mui/material';
import { useTranslations } from 'next-intl';
import { startTransition, useActionState, useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { createClient } from '@/utils/supabase/client';
import { signScheme } from '@/utils/validation';
import PasswordField from './PasswordField';
import type { AuthPageProps } from './';
import type { SignState } from '@/app/types/types';
import type { SignFormData } from '@/utils/validation';
import type { SyntheticEvent } from 'react';

type AuthFormProps = {
  formAction: (prevState: SignState, formData: FormData) => Promise<SignState>;
} & AuthPageProps;

const initialState: SignState = {
  error: null,
};

export default function AuthForm({ mode, formAction }: AuthFormProps) {
  const [state, formActionUse, pending] = useActionState(formAction, initialState);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const t = useTranslations('Auth.AuthForm');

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
    });
  };

  useEffect(() => {
    if (state.error?.message) {
      setOpenSnackbar(true);
    }
  }, [state.error]);

  const handleCloseSnackbar = (_event?: SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') return;
    setOpenSnackbar(false);
  };

  return (
    <>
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

      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="error" variant="filled" sx={{ width: '100%' }}>
          {state.error?.message}
        </Alert>
      </Snackbar>
    </>
  );
}
