import HistoryContainer from '@/components/History/HistoryContainer';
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

export default function HistoryPage() {
  return <HistoryContainer />;
}
