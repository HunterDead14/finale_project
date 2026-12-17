import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Providers } from './providers';
import '../src/styles/tokens.css';
import '../src/styles/layout.css';
import '../src/styles/catalog.css';
import '../src/styles/drawer.css';
import '../src/styles/pages.css';
import '../src/styles/home.css';
import '../src/styles/split.css';
import '../src/styles/states.css';

export const metadata: Metadata = {
  title: 'N!KO Store — музичні інструменти та студійне обладнання',
  description:
    'N!KO Store — приватна колекція музичних інструментів і студійного обладнання для сцени, студії та колекції.',
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0b',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,400&family=Manrope:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
