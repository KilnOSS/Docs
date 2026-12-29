import type { Metadata, Viewport } from 'next';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { Banner } from 'fumadocs-ui/components/banner';
import { ArrowUpRight } from 'lucide-react';
import './global.css';
import { Inter } from 'next/font/google';
import { appDescription, appName, links, siteUrl } from '@/lib/shared';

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
        <RootProvider>
          <Banner
            id="kiln-v0-1-1"
            className="border-b border-fd-primary/20 bg-fd-primary/[0.07] px-10 text-fd-foreground"
          >
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
              <span className="size-1.5 rounded-full bg-fd-primary" aria-hidden="true" />
              <span className="font-semibold">Kiln v0.1.1 pre-release</span>
              <span className="text-fd-muted-foreground max-sm:hidden">
                is out for Apple Silicon.
              </span>
              <a
                href={links.releases}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-0.5 font-medium text-fd-primary underline decoration-fd-primary/40 underline-offset-4 transition-colors hover:decoration-fd-primary"
              >
                Download
                <ArrowUpRight className="size-3.5" />
              </a>
            </span>
          </Banner>
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
