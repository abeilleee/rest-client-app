import VariablesContainer from '@/components/Variables/VariablesContainer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Environment Variables | REST Client App',
  description:
    'Manage your environment variables in REST Client App. Create, edit, and organize variables for API requests with ease.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function VariablesPage() {
  return <VariablesContainer />;
}
