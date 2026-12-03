import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ArcticShift · Data integration platform',
  description: 'Plan, orchestrate, and observe data movement with ArcticShift',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
