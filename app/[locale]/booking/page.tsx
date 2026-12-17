import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BookingClient from '@/components/BookingClient';
import { LOCALES, UI, type Locale } from '@/data/tours';
import { getPrices, pricesById } from '@/lib/prices';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const DESC: Record<Locale, string> = {
    en: 'Your BYZIST booking request: one flat price per group of up to 8, confirmed personally by Ergin on WhatsApp. This is a request, not an instant reservation.',
    de: 'Ihre BYZIST Buchungsanfrage: ein Festpreis pro Gruppe bis 8 Personen, persönlich von Ergin per WhatsApp bestätigt. Eine Anfrage, keine Sofortbuchung.',
    zh: '您的 BYZIST 预订申请：每组最多 8 人一口价，由 Ergin 在 WhatsApp 上亲自确认。这是申请，不是即时预订。',
    tr: 'BYZIST rezervasyon talebiniz: 8 kişiye kadar grup başına tek fiyat, Ergin WhatsApp üzerinden bizzat onaylar. Bu bir taleptir, anında rezervasyon değildir.',
    ru: 'Ваш запрос на бронирование BYZIST: одна цена за группу до 8 человек, Эргин подтверждает лично в WhatsApp. Это запрос, а не мгновенная бронь.',
    fr: "Votre demande de réservation BYZIST : un prix unique par groupe jusqu'à 8 personnes, confirmé personnellement par Ergin sur WhatsApp. Une demande, pas une réservation instantanée.",
  };
  return {
    title: `${UI[locale as Locale].your_booking}, BYZIST`,
    description: DESC[locale as Locale],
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
