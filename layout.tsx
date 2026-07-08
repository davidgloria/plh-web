import type { Metadata } from 'next';
import { Anton, Barlow_Condensed, IBM_Plex_Mono } from 'next/font/google';
import { TopBar } from '@/components/layout/TopBar';
import { BottomTabBar } from '@/components/layout/BottomTabBar';
import './globals.css';

const anton = Anton({
  variable: '--font-anton',
  subsets: ['latin'],
  weight: '400',
});

const barlow = Barlow_Condensed({
  variable: '--font-barlow',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const plexMono = IBM_Plex_Mono({
  variable: '--font-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Pro League Hub — Broadcast home of amateur sport',
  description:
    'Live games, standings, stat leaders, and league news — broadcast-grade production for Philippine amateur sports leagues.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${barlow.variable} ${plexMono.variable}`}>
      <body>
        <TopBar />
        {children}
        <BottomTabBar />
      </body>
    </html>
  );
}
