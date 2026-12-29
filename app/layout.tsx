import type { ReactNode } from 'react';
import type { Viewport } from 'next';
import { Inter, Playfair_Display, Cinzel } from 'next/font/google';
import './globals.css';
import { LOCALES } from '@/data/tours';
import CartProvider from '@/components/CartProvider';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import SmartSplash from '@/components/SmartSplash';
import SmoothScroll from '@/components/SmoothScroll';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import ClickTracker from '@/components/ClickTracker';
import HtmlLang from '@/components/HtmlLang';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-inter',
});

// Typography system (2026-11-30, researched for luxury travel):
// Playfair Display carries the headlines, Cinzel — Roman inscription
// capitals — carries the BYZIST wordmark and the small caps labels,
// and Inter stays as the quiet workhorse for text, forms and buttons.
const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700', '800'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display',
});
const cinzel = Cinzel({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-brand',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata = {
  metadataBase: new URL('https://www.byzist.com'),
  verification: {
    google: 'hiAtP_AN7NeIWdt1nfNcLse_kD8yQHfoVcF9j_-Vdqw',
    yandex: '8fc684c2780ace29',
    other: {
      'naver-site-verification': '94a6f46d9460fe9f04fd405d141ddce854a3bf1f',
      'shenma-site-verification': 'e133ea2b7f6171d6337b46ef0b55eed7_1796243537',
    },
  },
  title: 'Istanbul Tours | BYZIST',
  description:
    'Skip-the-line tickets and private guided tours of Hagia Sophia, Topkapi Palace, Grand Bazaar, and Bosphorus yacht cruises with licensed guide Ergin Karakoyun. Book direct, 25% deposit, confirmed on WhatsApp.',
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  // <html lang> must match the page locale (Wave 4). It used to come
  // from headers() (middleware x-pathname), which forced every public
  // page to render dynamically. The pages are now prerendered with
  // weekly ISR, so the static HTML carries lang="en" and the inline
  // script below corrects it from the URL before first paint;
  // <HtmlLang /> keeps it correct after client-side navigation.
  // Non-locale routes (/admin, /design-board) stay "en".
  return (
    <html
        lang="en"
        className={`${inter.variable} ${playfair.variable} ${cinzel.variable}`}
        suppressHydrationWarning
      >
      <head>
        {/* TÜRSAB DDS verification reads the referring site. */}
        <meta name="referrer" content="origin" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var L=${JSON.stringify(LOCALES)};var seg=location.pathname.split('/')[1]||'';if(L.indexOf(seg)>-1)document.documentElement.lang=seg;}catch(e){}try{var r=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;var p=location.pathname;var skip=p.indexOf('/admin')===0||p.indexOf('/design-board')===0;var seen=false;try{seen=!!sessionStorage.getItem('byzist-splash-seen');}catch(e2){}if(r||skip||seen){document.documentElement.classList.add('splash-done');}}catch(e){}`,
          }}
        />
      </head>
      <body>
        <HtmlLang />
        <SmartSplash />
        <CartProvider>
          <SmoothScroll>
            {children}
            <FloatingWhatsApp />
          </SmoothScroll>
        </CartProvider>
        <Analytics />
        {/* Wave 11 (theme 11): Vercel Speed Insights — real-user Core Web
            Vitals per route. The site is below CrUX's traffic threshold,
            so Google has no field data at all; this is the only way to get
            a real-user LCP/INP/CLS verdict instead of lab guesses. */}
        <SpeedInsights />
        <ClickTracker />
      </body>
    </html>
  );
}
