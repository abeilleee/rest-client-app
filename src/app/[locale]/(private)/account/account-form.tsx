'use client';

import {
  Button,
  CircularProgress,
  Paper,
  TextField,
  Typography,
  Stack,
  Snackbar,
  Alert,
  Container,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import type { User } from '@supabase/supabase-js';

type Profile = {
  full_name: string | null;
  username: string | null;
  website: string | null;
  avatar_url: string | null;
};

export default function AccountForm({ user }: { user: User | null }) {
  const t = useTranslations('Account');
  const supabase = createClient();

  const [fullName, setFullName] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [userWebsite, setUserWebsite] = useState<string | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [notificationType, setNotificationType] = useState<'success' | 'error'>('success');

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotificationMessage(message);
    setNotificationType(type);
    setIsNotificationOpen(true);
  };

  const closeNotification = (event?: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') return;
    setIsNotificationOpen(false);
  };

  const loadUserProfile = useCallback(async () => {
    try {
      setLoading(true);

      const { data, error, status } = await supabase
        .from('profiles')
        .select('full_name, username, website, avatar_url')
        .eq('id', user?.id)
        .single();

      if (error && status !== 406) throw error;

      if (data) {
        const profile = data as Profile;
        setFullName(profile.full_name ?? '');
        setUserName(profile.username ?? '');
        setUserWebsite(profile.website ?? '');
        setAvatarUrl(profile.avatar_url ?? '');
      }
    } catch (error) {
      if (error instanceof Error) {
        showNotification(t('loadError', { message: error.message }), 'error');
      }
    } finally {
      setLoading(false);
    }
  }, [user, supabase, t]);

  useEffect(() => {
    if (user) void loadUserProfile();
  }, [user, loadUserProfile]);

  async function saveUserProfile() {
    try {
      setLoading(true);

      const { error } = await supabase.from('profiles').upsert({
        id: user?.id as string,
        full_name: fullName,
        username: userName,
        website: userWebsite,
        avatar_url: avatarUrl,
        updated_at: new Date().toISOString(),
      });

      if (error) throw error;

      showNotification(t('updateSuccess'), 'success');
    } catch (error) {
      if (error instanceof Error) {
        showNotification(t('updateError', { message: error.message }), 'error');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container
      maxWidth="sm"
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        p: 2,
      }}
    >
      <Paper elevation={4} sx={{ p: 4, width: '100%', maxWidth: 500, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight={600} gutterBottom>
          {t('myProfile')}
        </Typography>

        <Stack direction="column" gap={2}>
          <TextField label={t('email')} value={user?.email || ''} fullWidth disabled />
          <TextField
            label={t('fullName')}
            value={fullName || ''}
            onChange={(e) => {
              setFullName(e.target.value);
            }}
            fullWidth
          />
          <TextField
            label={t('userName')}
            value={userName || ''}
            onChange={(e) => {
              setUserName(e.target.value);
            }}
            fullWidth
          />
          <TextField
            label={t('website')}
            type="url"
            value={userWebsite || ''}
            onChange={(e) => {
              setUserWebsite(e.target.value);
            }}
            fullWidth
          />
          <Button
            variant="contained"
            color="primary"
            onClick={() => void saveUserProfile()}
            disabled={loading}
            fullWidth
            startIcon={loading && <CircularProgress size={24} />}
          >
            {!loading && t('saveChanges')}
          </Button>
          <form action="/api/auth/signout" method="post">
            <Button variant="outlined" color="secondary" type="submit" fullWidth>
              {t('signOut')}
            </Button>
          </form>
        </Stack>
      </Paper>

      <Snackbar
        open={isNotificationOpen}
        autoHideDuration={3000}
        onClose={closeNotification}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={closeNotification} severity={notificationType} variant="filled" sx={{ width: '100%' }}>
          {notificationMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
}
