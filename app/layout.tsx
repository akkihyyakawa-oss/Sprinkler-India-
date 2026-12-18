import type { Metadata } from 'next';
import './globals.css';
import { SITE_CONFIG } from '@/lib/site-config';
import { EnquiryProvider } from '@/components/EnquiryContext';
import { LanguageProvider } from '@/components/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnquiryBasketDrawer from '@/components/EnquiryBasketDrawer';
import WhatsAppFloatButton from '@/components/WhatsAppFloatButton';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || SITE_CONFIG.url),
  applicationName: SITE_CONFIG.displayName,
  title: {
    default: 'The Sprinkler India – Smart Irrigation. Better Farming.',
    template: '%s | The Sprinkler India',
  },
  description: SITE_CONFIG.description,
  authors: [{ name: SITE_CONFIG.displayName, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.displayName,
  publisher: SITE_CONFIG.displayName,
  keywords: [
    'The Sprinkler India',
    'Sprinkler India',
    'drip irrigation Maharashtra',
    'agricultural sprinkler systems India',
    'HDPE irrigation pipes',
    'PVC irrigation pipes',
    'disc filter',
    'screen filter',
    'micro irrigation Maharashtra',
  ],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'The Sprinkler India – Smart Irrigation. Better Farming.',
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    type: 'website',
    siteName: SITE_CONFIG.displayName,
    locale: 'en_IN',
    images: [
      {
        url: '/images/hero-maharashtra.jpg',
        width: 1200,
        height: 630,
        alt: 'The Sprinkler India – Smart Irrigation. Better Farming.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Sprinkler India – Smart Irrigation. Better Farming.',
    description: SITE_CONFIG.description,
    images: ['/images/hero-maharashtra.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE_CONFIG.displayName,
  slogan: SITE_CONFIG.tagline,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  telephone: SITE_CONFIG.phoneDisplay,
  email: SITE_CONFIG.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Samarth Krupa Building, Room No. 06, Near DHP Imperial',
    addressLocality: 'Dombivli (East)',
    addressRegion: 'Maharashtra',
    postalCode: '421201',
    addressCountry: 'IN',
  },
  areaServed: [
    {
      '@type': 'State',
      name: 'Maharashtra',
    },
    {
      '@type': 'State',
      name: 'Goa',
    },
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:30',
      closes: '18:00',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen w-full overflow-x-clip flex flex-col bg-white text-[#0B261D] selection:bg-[#0284C7]/15 selection:text-[#0B3D2E]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <EnquiryProvider>
            <Navbar />
            <main className="flex-1 w-full overflow-x-clip">{children}</main>
            <Footer />
            <EnquiryBasketDrawer />
            <WhatsAppFloatButton />
          </EnquiryProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
