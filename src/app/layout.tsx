import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { SmoothScrollProvider } from '@/components/ui/SmoothScrollProvider';
import { AtelierCursor } from '@/components/ui/AtelierCursor';
import { ScrollProgressBar } from '@/components/ui/InteractivePrimitives';

export const metadata: Metadata = {
  title: {
    default: 'Farhan Rasendriya — UI/UX Designer & Front-end Developer',
    template: '%s — Farhan Rasendriya',
  },
  description:
    'Selected works, case studies, and interface engineering by Farhan Rasendriya — UI/UX Designer & Front-end Developer based in Jakarta Selatan.',
  icons: {
    icon: '/favicon.svg',
  },
  keywords: [
    'UI/UX Designer',
    'Front-end Developer',
    'Full-stack Developer',
    'React Developer',
    'Next.js',
    'Astro',
    'Figma',
    'Portfolio',
    'Farhan Rasendriya',
  ],
  authors: [{ name: 'Farhan Rasendriya' }],
  creator: 'Farhan Rasendriya',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Farhan Rasendriya — UI/UX Designer & Front-end Developer',
    description:
      'Designing considered digital interfaces and building fast, enduring web experiences from Jakarta Selatan.',
    siteName: 'Farhan Rasendriya',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#FAF8F4',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="light" className="relative" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('farhan-kinetic-theme-v3');var m=(t==='dark'||t==='light')?t:'light';document.documentElement.setAttribute('data-theme',m);document.documentElement.classList.toggle('dark',m==='dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen font-jakarta antialiased flex flex-col relative">
        <ThemeProvider>
          <SmoothScrollProvider>
            {/* Ultra-subtle fine-art paper grain */}
            <div
              aria-hidden="true"
              className="paper-grain fixed inset-0 pointer-events-none z-[1]"
            />
            <ScrollProgressBar />
            <AtelierCursor />
            <div className="relative z-[2] flex-grow flex flex-col">
              {children}
            </div>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
