'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LOCALES, type Locale } from '@/data/tours';

// Localized 404 (cycle 102, F27): the page was hardcoded English in all
// six locales. The locale is the first path segment; it used to come
// from headers() (middleware x-pathname), which kept this page dynamic.
// It now resolves on the client after mount (English first paint), so
// no public route reads request headers.
const COPY: Record<Locale, { title: string; message: string; back: string }> = {
  en: {
    title: 'Page not found | BYZIST',
    message: 'This page does not exist.',
    back: 'Back to Istanbul Tours',
  },
  de: {
    title: 'Seite nicht gefunden | BYZIST',
    message: 'Diese Seite gibt es nicht.',
    back: 'Zurück zu den Istanbul-Touren',
  },
  zh: {
    title: '找不到页面 | BYZIST',
    message: '找不到这个页面。',
    back: '返回伊斯坦布尔行程',
  },
  tr: {
    title: 'Sayfa bulunamadı | BYZIST',
    message: 'Bu sayfa bulunamadı.',
    back: 'İstanbul turlarına dön',
  },
  ru: {
    title: 'Страница не найдена | BYZIST',
    message: 'Такой страницы нет.',
    back: 'Вернуться к турам по Стамбулу',
  },
  fr: {
    title: 'Page introuvable | BYZIST',
    message: "Cette page n'existe pas.",
    back: "Retour aux visites d'Istanbul",
  },
};

export default function NotFound() {
  const pathname = usePathname() || '';
  const [locale, setLocale] = useState<Locale>('en');
  useEffect(() => {
    const seg = pathname.split('/')[1] || '';
    const loc = (LOCALES as readonly string[]).includes(seg) ? (seg as Locale) : 'en';
    setLocale(loc);
    document.title = COPY[loc].title;
  }, [pathname]);
  const copy = COPY[locale];
  return (
    <section style={{ padding: '80px 20px', textAlign: 'center' }}>
      <div className="wrap">
        <h1 style={{ fontSize: 48, marginBottom: 16 }}>404</h1>
        <p style={{ fontSize: 18, marginBottom: 24, color: '#4A5568' }}>{copy.message}</p>
        <Link href={`/${locale}`} className="btn accent" style={{ display: 'inline-block' }}>
          {copy.back}
        </Link>
      </div>
    </section>
  );
}
