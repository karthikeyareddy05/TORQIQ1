import './globals.css';
import type { Metadata } from 'next';
import { defaultMetadata } from '@/lib/seo';
import { clsx } from 'clsx';
import Header from '@/components/Header';
import PageTransition from '@/components/PageTransition';
import Footer from '@/components/Footer';
import QueryProvider from '@/components/QueryProvider';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={clsx(inter.className, 'min-h-dvh antialiased bg-[color:var(--bg)] text-[color:var(--text)]')}>
        <QueryProvider>
          <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(1200px_600px_at_10%_-20%,rgba(255,122,0,0.12),transparent),radial-gradient(1200px_600px_at_90%_120%,rgba(0,224,184,0.08),transparent)]" />
          <Header />
          <PageTransition>
            {children}
          </PageTransition>
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
