import dynamic from 'next/dynamic';
import type { Metadata } from 'next';
const VariablesContainer = dynamic(() => import('@/components/Variables/VariablesContainer'));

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
