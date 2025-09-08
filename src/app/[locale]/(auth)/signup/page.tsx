import AuthPage from '@/components/Auth';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign Up | REST Client App',
  description: 'Create a new account to manage your REST Client App settings and requests.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function SignUpPage() {
  return <AuthPage mode="signUp" />;
}
