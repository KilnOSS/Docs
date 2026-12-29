import type { Metadata, Viewport } from 'next';
import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import { Inter } from 'next/font/google';
import { appDescription, appName, siteUrl } from '@/lib/shared';

const inter = Inter({
  subsets: ['latin'],
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fff5f6' },
    { media: '(prefers-color-scheme: dark)', color: '#1a0409' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${appName} — Native macOS container workspace`,
    template: `%s | ${appName}`,
  },
  description: appDescription,
  applicationName: appName,
  keywords: [
    'Kiln',
    'macOS',
    'Apple Container',
    'Docker',
    'containers',
    'SwiftUI',
    'Rust',
    'Docker Compose',
    'Kubernetes',
    'Linux virtual machines',
  ],
  authors: [{ name: 'Kiln contributors', url: 'https://github.com/ranveersoni98/Kiln' }],
  openGraph: {
    type: 'website',
    siteName: appName,
    title: `${appName} — Native macOS container workspace`,
    description: appDescription,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${appName} — Native macOS container workspace`,
    description: appDescription,
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
