import dynamic from 'next/dynamic';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client | REST Client App',
  description: 'Manage, send, and test your HTTP requests easily with REST Client App.',
  robots: {
    index: false,
    follow: true,
  },
};

const ClientPage = dynamic(() => import('@/components/Client/ClientPage'));

export default function Client() {
  return <ClientPage />;
}
