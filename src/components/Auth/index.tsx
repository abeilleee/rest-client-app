import { Stack } from '@mui/material';
import { signIn, signUp } from '@/app/actions';
import AuthContainer from './AuthContainer';
import AuthFooter from './AuthFooter';
import AuthForm from './AuthForm';
import AuthHeader from './AuthHeader';
import type { AuthMode } from '@/types/types';

export type AuthPageProps = {
  mode: AuthMode;
};

const formActions = {
  signIn,
  signUp,
} as const;

export default function AuthPage({ mode }: AuthPageProps) {
  return (
    <AuthContainer>
      <AuthHeader mode={mode} />
      <Stack gap={2}>
        <AuthForm mode={mode} formAction={formActions[mode]} />
        <AuthFooter mode={mode} />
      </Stack>
    </AuthContainer>
  );
}
