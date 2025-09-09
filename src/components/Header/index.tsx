'use client';

import { Alert, AppBar, Button, Snackbar, Stack } from '@mui/material';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import { useTranslations } from 'next-intl';
import { startTransition, useActionState, useEffect, useState } from 'react';
import { signOut } from '@/app/actions';
import { useSignOutRedirect } from '@/hooks/useSignOutRedirect';
import { Link } from '@/i18n/navigation';
import { createClient } from '@/utils/supabase/client';
import LocaleSelector from './LocaleSelector';
import type { SignState } from '@/app/types/types';
import type { PropsWithChildren, SyntheticEvent } from 'react';

type HeaderProps = {
  isAuth: boolean;
  window?: () => Window;
};

type ElevationProps = {
  window?: () => Window;
};

function ElevationScroll({ window, children }: PropsWithChildren<ElevationProps>) {
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
    target: typeof window !== 'undefined' ? window() : undefined,
  });

  const height = trigger ? '4rem' : '5rem';

  return (
    <>
      <AppBar
        elevation={trigger ? 6 : 0}
        sx={{
          transition: 'height 0.4s ease',
          height: height,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        {children}
      </AppBar>

      <Box sx={{ height, transition: 'height 0.4s ease' }} />
    </>
  );
}

const initialState: SignState = {
  error: null,
};

export default function Header({ isAuth, window }: HeaderProps) {
  const [state, formAction, pending] = useActionState(signOut, initialState);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const t = useTranslations('Header');

  useSignOutRedirect();
  const supabase = createClient();

  const onSubmit = async () => {
    await supabase.auth.signOut();
    startTransition(() => {
      formAction();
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
      <ElevationScroll window={window}>
        <Toolbar>
          <Stack maxWidth="xl" flex={1} direction="row" gap={2} justifyContent="space-between" marginX="auto">
            <Stack direction="row" gap={2} alignItems="center">
              <Button component={Link} href="/" sx={{ display: 'flex' }}>
                <Box
                  component="img"
                  src="/logo.svg"
                  alt="Logo"
                  sx={{ width: { xs: 40, md: 50 }, height: { xs: 40, md: 50 } }}
                />
              </Button>

              {isAuth && (
                <Stack direction="row" gap={2} alignItems="center">
                  <Button size="large" variant="contained" component={Link} href="/client">
                    {t('client')}
                  </Button>
                  <Button size="large" variant="contained" component={Link} href="/history">
                    {t('history')}
                  </Button>
                  <Button size="large" variant="contained" component={Link} href="/variables">
                    {t('variables')}
                  </Button>
                </Stack>
              )}
            </Stack>

            <Stack direction="row" gap={6} alignItems="center">
              <Stack direction="row" gap={2} alignItems="center">
                {isAuth ? (
                  <form onSubmit={() => void onSubmit()}>
                    <Button disabled={pending} type="submit" size="large" variant="contained">
                      {t('signOut')}
                    </Button>
                  </form>
                ) : (
                  <>
                    <Button size="large" variant="contained" component={Link} href="/signin">
                      {t('signIn')}
                    </Button>
                    <Button size="large" variant="contained" component={Link} href="/signup">
                      {t('signUp')}
                    </Button>
                  </>
                )}
              </Stack>
              <LocaleSelector />
            </Stack>
          </Stack>
        </Toolbar>
      </ElevationScroll>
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
