import './globals.scss';
import type { ReactNode } from 'react';
import { Plus_Jakarta_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import { siteUrl } from '@/lib/config/site';
import type { Metadata, Viewport } from 'next';
import { AppToaster } from '@/components/layout/app-toaster';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { OverlayScrollRoot } from '@/components/ui/overlay-scroll';
import { AppProviders } from '@/components/providers/app-providers';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-jakarta',
  display: 'swap',
});

const nunito = localFont({
  src: [
    {
      path: '../public/fonts/nunito-sans/nunito-sans-latin.woff2',
      weight: '200 900',
      style: 'normal',
    },
  ],
  variable: '--font-nunito',
  display: 'swap',
  adjustFontFallback: false,
  preload: false,
});

const darkerGrotesque = localFont({
  src: '../public/fonts/darker-grotesque/darker-grotesque-latin.woff2',
  weight: '300 900',
  style: 'normal',
  variable: '--font-grotesque',
  display: 'swap',
  adjustFontFallback: false,
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: {
    default: 'Tha Short of It',
    template: '%s | Tha Short of It',
  },
  description:
    'Tha Short of It (TSOI) connects short story writers, active readers, and the film and TV industry.',
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: 'any' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/favicon/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/favicon/site.webmanifest',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${nunito.variable} ${darkerGrotesque.variable} h-dvh overflow-hidden`}
    >
      <body className={`${plusJakarta.className} h-dvh overflow-hidden bg-white text-black`}>
        <OverlayScrollRoot>
          <AppProviders>
            <SiteHeader />
            {children}
            <SiteFooter />
          </AppProviders>
        </OverlayScrollRoot>
        <AppToaster />
      </body>
    </html>
  );
}
