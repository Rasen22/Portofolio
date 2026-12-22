import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { ThemeProvider, ScrollProgressBar } from '@/components/ui';

export const metadata: Metadata = {
  title: {
    default: 'Farhan Rasendriya | UI/UX Designer & Front-end Developer',
    template: '%s | Farhan Rasendriya',
  },
  description:
    'Portfolio of Farhan Rasendriya — UI/UX Designer & Front-end Developer based in Jakarta Selatan crafting smooth, functional, and human-centered web experiences.',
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
    title: 'Farhan Rasendriya | UI/UX Designer & Front-end Developer',
    description:
      'Turning rough ideas into smooth, high-converting digital products that connect people with purpose.',
    siteName: 'Farhan Rasendriya Portfolio',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#070A14',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Poppins:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('farhan-portfolio-theme');var m=(t==='light'||t==='dark')?t:'dark';document.documentElement.setAttribute('data-theme',m);document.documentElement.classList.toggle('dark',m==='dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen font-jakarta antialiased flex flex-col relative">
        <ThemeProvider>
          {/* Subtle Global Tactile Grain */}
          <div
            aria-hidden="true"
            className="noise-overlay fixed inset-0 pointer-events-none z-[1] opacity-[0.025]"
          />
          <ScrollProgressBar />
          <div className="relative z-[2] flex-grow flex flex-col">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
