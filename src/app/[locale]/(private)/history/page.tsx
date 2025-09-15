import dynamic from 'next/dynamic';
import { getAnalytics } from '@/utils/supabase/analytics';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Request History | REST Client App',
  description:
    'View and manage your REST Client request history. Quickly access, resend, and organize previously sent HTTP requests.',
  robots: {
    index: false,
    follow: true,
  },
};

const HistoryPage = dynamic(() => import('@/components/History'));

export default async function HistoryAndAnaliticsPage() {
  const history = await getAnalytics();

  return <HistoryPage history={history} />;
}
