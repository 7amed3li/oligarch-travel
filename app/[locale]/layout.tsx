import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import TopStrip from '@/components/TopStrip';
import Footer from '@/components/Footer';
import BottomBar from '@/components/BottomBar';
import { LOCALES, UI, type Locale } from '@/data/tours';

// Weekly ISR for every public page under /[locale] (each page also
// declares it); all six locales are prerendered at build time.
// The language-switcher segment and the footer WhatsApp prefill used
// to come from headers() here, which forced dynamic rendering; both
// now read usePathname() on the client.
export const revalidate = 604800;
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  return (
    <>
      <div className="site-top">
        <Header locale={loc} u={UI[loc]} />
        <TopStrip locale={loc} />
      </div>
      <main>{children}</main>
      <Footer locale={loc} u={UI[loc]} />
      <BottomBar locale={loc} u={UI[loc]} />
    </>
  );
}
