// Guide-article shell + data blocks for the long-form guide pages
// (data/guides.ts). Server-rendered; schema mirrors visible content:
// Article (author = Ergin), BreadcrumbList (mirrors the visible crumb),
// FAQPage (mirrors the visible FAQ verbatim — item 16 hygiene).
import type { ReactNode } from 'react';
import Link from 'next/link';
import { PROFILE_LINKS } from '@/data/links';
import { DISCOVER_PAGE } from '@/data/discover';
import type { GuidePageDef } from '@/data/guides';
import { TOUR_ORDER, TOURS, TRUST, UI, type Locale } from '@/data/tours';
import { fmtMoney } from '@/lib/cart';
import { priceText } from '@/lib/seo';
import { getPrices, priceOf } from '@/lib/prices';
import { AGENCY_ID, SITE_URL, breadcrumbJsonLd, faqJsonLd, jsonLdString } from '@/lib/schema';

const HOME_LABEL: Record<Locale, string> = {
  en: 'Home',
  de: 'Startseite',
  zh: '首页',
  tr: 'Ana Sayfa',
  ru: "Главная",
};

const FAQ_TITLE: Record<Locale, string> = {
  en: 'Frequently asked questions',
  de: 'Häufige Fragen',
  zh: '常见问题',
  tr: 'Sık sorulan sorular',
  ru: "Часто задаваемые вопросы",
};

const TABLE_LABELS: Record<
  Locale,
  { tour: string; duration: string; price: string; fee: string; each8: string; each4: string; each2: string }
> = {
  en: {
    tour: 'Tour',
    duration: 'Duration',
    price: 'Price per group',
    fee: 'Guide fee (per group)',
    each8: 'Each in a group of 8',
    each4: 'Each in a group of 4',
    each2: 'Each in a group of 2',
  },
  de: {
    tour: 'Tour',
    duration: 'Dauer',
    price: 'Preis pro Gruppe',
    fee: 'Guide-Gebühr (pro Gruppe)',
    each8: 'Pro Person in einer 8er-Gruppe',
    each4: 'Pro Person in einer 4er-Gruppe',
    each2: 'Pro Person in einer 2er-Gruppe',
  },
  zh: {
    tour: '行程',
    duration: '时长',
    price: '每组价格',
    fee: '导游费(每组)',
    each8: '8 人团每人',
    each4: '4 人团每人',
    each2: '2 人团每人',
  },
  tr: {
    tour: 'Tur',
    duration: 'Süre',
    price: 'Grup başına fiyat',
    fee: 'Rehber ücreti (grup başına)',
    each8: '8 kişilik grupta kişi başı',
    each4: '4 kişilik grupta kişi başı',
    each2: '2 kişilik grupta kişi başı',
  },
  ru: {
   "duration": "Продолжительность",
   "each2": "С человека в группе из 2",
   "each4": "С человека в группе из 4",
   "each8": "С человека в группе из 8",
   "fee": "Услуги гида (за группу)",
   "price": "Цена за группу",
   "tour": "Тур"
  },
};

/** All set tours with durations and per-group prices, from the data. */
export function TourPriceTable({ locale }: { locale: Locale }) {
  const loc = locale;
  const labels = TABLE_LABELS[loc];
  const u = UI[loc];
  const prices = getPrices();
  return (
    <table className="td-price-table ga-table">
      <thead>
        <tr>
          <th scope="col">{labels.tour}</th>
          <th scope="col">{labels.duration}</th>
          <th scope="col">{labels.price}</th>
        </tr>
      </thead>
      <tbody>
        {TOUR_ORDER.map((id) => {
          const c = TOURS[id].content[loc];
          const tp = priceOf(prices, id);
          const seasonal = id === 'topkapi-night';
          return (
            <tr key={id}>
              <th scope="row">
                <Link href={`/${loc}/tours/${id}`}>{c.name}</Link>
              </th>
              <td className="ga-td-plain">{c.duration}</td>
              <td>{seasonal ? u.night_badge : priceText(loc, tp)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** The per-group maths: what the flat fee becomes per person. */
export function SplitTable({ locale }: { locale: Locale }) {
  const loc = locale;
  const labels = TABLE_LABELS[loc];
  const prices = getPrices();
  const ids = ['hagia-sophia', 'topkapi-palace', 'full-day-istanbul'];
  return (
    <table className="td-price-table ga-table">
      <thead>
        <tr>
          <th scope="col">{labels.tour}</th>
          <th scope="col">{labels.fee}</th>
          <th scope="col">{labels.each8}</th>
          <th scope="col">{labels.each4}</th>
          <th scope="col">{labels.each2}</th>
        </tr>
      </thead>
      <tbody>
        {ids.map((id) => {
          const tp = priceOf(prices, id);
          const fee = tp.perGroup;
          return (
            <tr key={id}>
              <th scope="row">{TOURS[id].content[loc].name}</th>
              <td>{fmtMoney(tp.currency, fee)}</td>
              <td>{fmtMoney(tp.currency, fee / 8)}</td>
              <td>{fmtMoney(tp.currency, fee / 4)}</td>
              <td>{fmtMoney(tp.currency, fee / 2)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** The site's own published review scores, linked to their platforms. */
export function ReviewsBlock({ locale }: { locale: Locale }) {
  const trust = TRUST[locale];
  const rows: { score: string; label: string; href: string }[] = [
    { score: trust[0][0], label: trust[0][1], href: PROFILE_LINKS.tripadvisor },
    { score: trust[1][0], label: trust[1][1], href: PROFILE_LINKS.viator },
    { score: trust[2][0], label: trust[2][1], href: PROFILE_LINKS.airbnb },
  ];
  return (
    <div className="ga-reviews">
      {rows.map((r) => (
        <a key={r.label} href={r.href} target="_blank" rel="noopener noreferrer" className="ga-review-card">
          <strong>{r.score}</strong>
          <span>{r.label}</span>
        </a>
      ))}
    </div>
  );
}

export default function GuideArticle({
  locale,
  def,
  slots,
}: {
  locale: Locale;
  def: GuidePageDef;
  slots?: Record<number, ReactNode>;
}) {
  const loc = locale;
  const u = UI[loc];
  const url = `${SITE_URL}/${loc}/${def.slug}`;
  const sections = def.sections[loc];
  const faq = def.faq[loc];

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: def.seoTitle[loc],
    description: def.seoDesc[loc],
    image: `${SITE_URL}${def.img}`,
    mainEntityOfPage: url,
    author: {
      '@type': 'Person',
      name: 'Ergin Karakoyun',
      url: `${SITE_URL}/${loc}/guide`,
    },
    publisher: { '@id': AGENCY_ID },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: HOME_LABEL[loc], url: `${SITE_URL}/${loc}` },
              { name: def.crumbLabel[loc], url },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(faq)) }}
      />

      <div className="gp-head">
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href={`/${loc}`}>{HOME_LABEL[loc]}</Link>
            <span className="crumb-sep" aria-hidden="true" />
            <span className="crumb-current">{def.crumbLabel[loc]}</span>
          </nav>
        </div>
      </div>

      <article className="di-article">
        <div className="wrap di-article-in">
          <h1>{def.h1[loc]}</h1>
          <p className="ga-lead">{def.intro[loc]}</p>

          {def.photos ? (
            <div className="di-gallery">
              {def.photos.map((p) => (
                <figure key={p.src} className="ga-photo-fig">
                  <img
                    src={`/img/${p.src}`}
                    alt={p.caption[loc]}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{p.caption[loc]}</figcaption>
                </figure>
              ))}
            </div>
          ) : null}

          {sections.map((s, i) => (
            <section key={s.heading}>
              <h2 className="ga-h2">{s.heading}</h2>
              {s.paras.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              {s.bullets ? (
                <ul className="ga-list">
                  {s.bullets.map((b) => (
                    <li key={b.slice(0, 24)}>{b}</li>
                  ))}
                </ul>
              ) : null}
              {slots?.[i] ?? null}
            </section>
          ))}

          <h2 className="ga-h2">{FAQ_TITLE[loc]}</h2>
          <div className="td-faq">
            {faq.map((f) => (
              <div className="td-faq-item" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>

          <div className="di-article-foot">
            <p className="di-article-cta-line">{DISCOVER_PAGE[loc].ctaLine}</p>
            <Link href={`/${loc}#builder`} className="gp-btn-primary">
              <span>{u.see_tours}</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </Link>
            <a
              href="https://wa.me/905553255565"
              target="_blank"
              rel="noopener noreferrer"
              className="gp-btn-secondary"
            >
              <span>WhatsApp · +90 555 325 55 65</span>
            </a>
          </div>
        </div>
      </article>
    </>
  );
}
