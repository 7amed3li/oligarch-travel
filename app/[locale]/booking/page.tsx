import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BookingClient from '@/components/BookingClient';
import { LOCALES, UI, type Locale } from '@/data/tours';
import { getPrices, pricesById } from '@/lib/prices';
import { routePriceText } from '@/lib/routePricing';
import { altFor, ogLocale } from '@/lib/seo';

// Weekly ISR: public pages are prerendered and revalidated
// every 7 days instead of rendering on every request.
export const revalidate = 604800;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const price = routePriceText(locale as Locale, getPrices().builder?.guideFees);
  const DESC: Record<Locale, string> = {
    en: `Your BYZIST booking request: ${price}, confirmed personally by Ergin on WhatsApp. This is a request, not an instant reservation.`,
    de: `Ihre BYZIST Buchungsanfrage: ${price}, persönlich von Ergin per WhatsApp bestätigt. Eine Anfrage, keine Sofortbuchung.`,
    zh: `您的 BYZIST 预订申请：${price}，由 Ergin 在 WhatsApp 上亲自确认。这是申请，不是即时预订。`,
    tr: `BYZIST rezervasyon talebiniz: ${price}, Ergin WhatsApp üzerinden bizzat onaylar. Bu bir taleptir, anında rezervasyon değildir.`,
    ru: `Ваш запрос на бронирование BYZIST: ${price}, Эргин подтверждает лично в WhatsApp. Это запрос, а не мгновенная бронь.`,
    fr: `Votre demande de réservation BYZIST : ${price}, confirmé personnellement par Ergin sur WhatsApp. Une demande, pas une réservation instantanée.`,
  };
  return {
    title: `${UI[locale as Locale].your_booking}, BYZIST`,
    description: DESC[locale as Locale],
    alternates: altFor('/booking', locale as Locale),
    openGraph: { ...ogLocale(locale as Locale), title: `${UI[locale as Locale].your_booking}, BYZIST`, description: DESC[locale as Locale], url: `/${locale}/booking`, siteName: 'BYZIST', type: 'website' },
    robots: { index: false, follow: true },
  };
}

export default async function BookingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  const prices = getPrices();
  return (
    <section>
      <div className="wrap">
        <h1 className="sec">{UI[loc].your_booking}</h1>
        <div style={{ marginTop: 22 }}>
          <BookingClient locale={loc} u={UI[loc]} prices={prices} byId={pricesById(prices)} />
        </div>
      </div>
    </section>
  );
}
