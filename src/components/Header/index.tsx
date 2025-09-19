'use client';

import { AppBar, Button, Stack } from '@mui/material';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import { useTranslations } from 'next-intl';
import { startTransition, useActionState, useEffect, useState } from 'react';
import { signOut } from '@/app/actions';
import { useNotifications } from '@/hooks/useNotifications';
import { useSignOutRedirect } from '@/hooks/useSignOutRedirect';
import { useRouter } from '@/i18n/navigation';
import { createClient } from '@/utils/supabase/client';
import LocaleSelector from './LocaleSelector';
import type { FormEvent, PropsWithChildren } from 'react';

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

const initialState = {
  errorMessage: null,
};

export default function Header({ isAuth, window }: HeaderProps) {
  const [state, formAction, pending] = useActionState(signOut, initialState);
  const [hasErrorBeenShown, setHasErrorBeenShown] = useState(false);
  const t = useTranslations('Header');
  const { showError } = useNotifications();
  const router = useRouter();

  useSignOutRedirect();
  const supabase = createClient();

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await supabase.auth.signOut();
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

  const handleLinkClick = (route: string) => {
    router.push(route);
    router.refresh();
  };

  return (
    <ElevationScroll window={window}>
      <Toolbar>
        <Stack maxWidth="xl" flex={1} direction="row" gap={2} justifyContent="space-between" marginX="auto">
          <Stack direction="row" gap={2} alignItems="center">
            <Button
              onClick={() => {
                handleLinkClick('/');
              }}
              sx={{ display: 'flex' }}
            >
              <Box
                component="img"
                src="/logo.svg"
                alt="Logo"
                sx={{ width: { xs: 40, md: 50 }, height: { xs: 40, md: 50 } }}
              />
            </Button>

            {isAuth && (
              <Stack direction="row" gap={2} alignItems="center">
                <Button
                  size="large"
                  variant="contained"
                  onClick={() => {
                    handleLinkClick('/client');
                  }}
                >
                  {t('client')}
                </Button>
                <Button
                  size="large"
                  variant="contained"
                  onClick={() => {
                    handleLinkClick('/history');
                  }}
                >
                  {t('history')}
                </Button>
                <Button
                  size="large"
                  variant="contained"
                  onClick={() => {
                    handleLinkClick('/variables');
                  }}
                >
                  {t('variables')}
                </Button>
              </Stack>
            )}
          </Stack>

          <Stack direction="row" gap={6} alignItems="center">
            <Stack direction="row" gap={2} alignItems="center">
              {isAuth ? (
                <>
                  <Button
                    size="large"
                    variant="contained"
                    onClick={() => {
                      handleLinkClick('/');
                    }}
                  >
                    {t('mainPage')}
                  </Button>
                  <form onSubmit={(event) => void onSubmit(event)}>
                    <Button disabled={pending} type="submit" size="large" variant="contained">
                      {t('signOut')}
                    </Button>
                  </form>
                </>
              ) : (
                <>
                  <Button
                    size="large"
                    variant="contained"
                    onClick={() => {
                      handleLinkClick('/signin');
                    }}
                  >
                    {t('signIn')}
                  </Button>
                  <Button
                    size="large"
                    variant="contained"
                    onClick={() => {
                      handleLinkClick('/signup');
                    }}
                  >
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
  );
}
