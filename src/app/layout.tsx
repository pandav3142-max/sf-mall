import type { Metadata, Viewport } from 'next';
import { Providers } from '@/components/Providers';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppFloat } from '@/components/WhatsApp';
import './globals.css';

export const metadata: Metadata = {
  title: 'littlenest — Baby & kids store',
  description: 'Feeding, diapering, toys and clothes for babies and kids. Delivered across India from Gujarat.',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#2A2F86' };

const fonts =
  'https://fonts.googleapis.com/css2?family=Baloo+Bhai+2:wght@600;700;800&family=Baloo+2:wght@600;700;800&family=Nunito:wght@400;600;700;800;900&family=Noto+Sans+Gujarati:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={fonts} />
      </head>
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
