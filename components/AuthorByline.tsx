// Visible author byline for every Article page (wave 6, theme 6: E-E-A-T).
// Google's "Who" question: is it self-evident to visitors who authored
// the content, and do bylines lead to information about the author?
// The name links to Ergin's author page (/guide), which carries the full
// bio and the Person schema with the stable @id every Article references.
// Strings are authored per locale in each locale's own natural byline
// form, never translated word-for-word from English. The name stays in
// its Latin form on every locale, as the site does everywhere else.
import Link from 'next/link';
import type { Locale } from '@/data/tours';

const BYLINE: Record<Locale, { before: string; after: string }> = {
  en: { before: 'Written by ', after: ' · Licensed Istanbul guide' },
  de: { before: 'Von ', after: ' · Lizenzierter Istanbul-Guide' },
  zh: { before: '作者：', after: '，持证伊斯坦布尔导游' },
  tr: { before: 'Yazan: ', after: ' · Lisanslı İstanbul rehberi' },
  ru: { before: 'Автор: ', after: ' · Лицензированный гид по Стамбулу' },
  fr: { before: 'Écrit par ', after: ' · Guide agréé à Istanbul' },
};

export default function AuthorByline({ locale }: { locale: Locale }) {
  const b = BYLINE[locale];
  return (
    <p className="di-byline">
      {b.before}
      <Link href={`/${locale}/guide`} rel="author">
        Ergin Karakoyun
      </Link>
      {b.after}
    </p>
  );
}
