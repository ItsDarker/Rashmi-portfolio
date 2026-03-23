import type { Metadata } from 'next';
import { siteConfig } from '@data/site-config';
import Navbar from '@layout/navbar';
import Footer from '@layout/footer';
import '@styles/globals.css';

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'mentorship',
    'career development',
    'leadership',
    'coaching',
    'professional growth',
  ],
  authors: [
    {
      name: siteConfig.author,
    },
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://rashmibharathan.com',
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-background text-foreground">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
