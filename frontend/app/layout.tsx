import type { Metadata } from 'next';
import './globals.css';
import { ReactQueryProvider } from '@/components/providers/ReactQueryProvider';
import Layout from '@/components/layout/Layout';
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: 'Hypesoft',
  description: 'Hypesoft Dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <ReactQueryProvider>
          <Layout>{children}</Layout>
          <Toaster richColors position="top-center" />
        </ReactQueryProvider>
      </body>
    </html>
  );
}

