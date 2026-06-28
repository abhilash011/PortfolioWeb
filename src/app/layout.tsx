import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Abhilash Mahamuni — Sr. Software Engineer | Full Stack Developer',
  description:
    'Portfolio of Abhilash Mahamuni, a Sr. Software Engineer with 4+ years of expertise in C#.NET, ASP.NET Core, ReactJS, SQL Server, and AWS. Based in Pune, India.',
  keywords: [
    'Abhilash Mahamuni',
    'Software Engineer',
    'Full Stack Developer',
    '.NET Developer',
    'React Developer',
    'Pune',
    'Portfolio',
  ],
  authors: [{ name: 'Abhilash Mahamuni', url: 'https://github.com/AbhilashMahamuni011' }],
  creator: 'Abhilash Mahamuni',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    title: 'Abhilash Mahamuni — Sr. Software Engineer',
    description: 'Full Stack Developer specializing in .NET, React, and cloud technologies.',
    siteName: 'AbhilashWorld Portfolio',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/icon-192.png',
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#7c3aed',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'dark';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <div className="noise-bg" aria-hidden="true" />
        <div className="orb orb-1" aria-hidden="true" />
        <div className="orb orb-2" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
