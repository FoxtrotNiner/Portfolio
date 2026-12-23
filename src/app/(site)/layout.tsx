import '@/styles/tailwind.css';
import '@/styles/portfolio.css';

import { LanguageProvider } from '@/components/Portfolio/LanguageProvider';
import SiteFooter from '@/components/Portfolio/SiteFooter';
import SiteHeader from '@/components/Portfolio/SiteHeader';
import localFont from 'next/font/local';
const plusJakarta = localFont({
  src: '../../assets/jakarta.woff2',
  weight: '200 800',
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' className={plusJakarta.className}>
      <body>
        <div className='isolate' id='home'>
          <LanguageProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
          </LanguageProvider>
        </div>
      </body>
    </html>
  );
}
