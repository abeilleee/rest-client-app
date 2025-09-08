import AuthPage from '@/components/Auth';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In | REST Client App',
  description: 'Sign in to your account to manage your REST client app settings and requests.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function SignInPage() {
  return <AuthPage mode="signIn" />;
}
