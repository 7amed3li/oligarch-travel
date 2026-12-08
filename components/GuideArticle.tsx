// Guide-article shell + data blocks for the long-form guide pages
// (data/guides.ts). Server-rendered; schema mirrors visible content:
// Article (author = Ergin), BreadcrumbList (mirrors the visible crumb),
// FAQPage (mirrors the visible FAQ verbatim — item 16 hygiene).
import type { ReactNode } from 'react';
import Link from 'next/link';
import { PROFILE_LINKS } from '@/data/links';
import { DISCOVER_PAGE } from '@/data/discover';
import type { GuidePageDef } from '@/data/guides';
import { REQUEST_ONLY_TOURS, TOUR_ORDER, TOURS, TRUST, UI, type Locale } from '@/data/tours';
import { fmtMoney } from '@/lib/cart';
import { SECTION_LASTMOD, formatUpdatedDate, priceText } from '@/lib/seo';
import AuthorByline from '@/components/AuthorByline';
import { getPrices, priceOf } from '@/lib/prices';
import { AGENCY_ID, PERSON_ID, SITE_URL, breadcrumbJsonLd, faqJsonLd, jsonLdString } from '@/lib/schema';

const HOME_LABEL: Record<Locale, string> = {
  en: 'Home',
  de: 'Startseite',
  zh: '首页',
  tr: 'Ana Sayfa',
  ru: "Главная",
  "fr": "Accueil"
};

const FAQ_TITLE: Record<Locale, string> = {
  en: 'Frequently asked questions',
  de: 'Häufige Fragen',
  zh: '常见问题',
  tr: 'Sık sorulan sorular',
  ru: "Часто задаваемые вопросы",
  "fr": "Questions fréquentes"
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
    fee: '导游费（每组）',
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
  "fr": {
   "duration": "Durée",
   "each2": "Chacun dans un groupe de 2",
   "each4": "Chacun dans un groupe de 4",
   "each8": "Chacun dans un groupe de 8",
   "fee": "Frais de guide (par groupe)",
   "price": "Prix par groupe",
   "tour": "Visite"
  }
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
          const requestOnly = REQUEST_ONLY_TOURS.includes(id);
          return (
            <tr key={id}>
              <th scope="row">
                <Link href={`/${loc}/tours/${id}`}>{c.name}</Link>
              </th>
              <td className="ga-td-plain">{c.duration}</td>
              <td>{seasonal ? u.night_badge : requestOnly ? u.request_badge : priceText(loc, tp)}</td>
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

/** Direct-vs-platform maths: the flat per-group fee, its split for a
 * group of 4, and what a platform booking would have to charge in
 * total for the guide to receive the same fee once a platform keeps
 * 25–30% of the payment. All inputs from data/prices.json. */
const COMPARE_LABELS: Record<
  Locale,
  { tour: string; direct: string; each4: string; platform: string; luxury: string; note: string }
> = {
  en: {
    tour: 'Tour',
    direct: 'Direct on BYZIST (per group)',
    each4: 'Direct: each in a group of 4',
    platform: 'On a platform: total for 4*',
    luxury: 'luxury',
    note: '*Illustration: what a platform booking would have to charge your group in total for the guide to receive the same fee, if the platform keeps 25–30% of the payment. Actual platform prices vary by listing and date.',
  },
  de: {
    tour: 'Tour',
    direct: 'Direkt bei BYZIST (pro Gruppe)',
    each4: 'Direkt: pro Person in einer 4er-Gruppe',
    platform: 'Auf einer Plattform: Gesamtpreis für 4*',
    luxury: 'Luxus',
    note: '*Rechenbeispiel: Was eine Plattformbuchung Ihrer Gruppe insgesamt kosten müsste, damit der Guide dieselbe Gebühr erhält, wenn die Plattform 25–30% der Zahlung behält. Die tatsächlichen Plattformpreise variieren je nach Angebot und Datum.',
  },
  zh: {
    tour: '行程',
    direct: '在 BYZIST 直接预订（每组）',
    each4: '直接预订：4 人团每人',
    platform: '在平台预订：4 人总价*',
    luxury: '豪华',
    note: '*这是示意计算：如果平台抽走付款的 25% 到 30%，平台要向您的团收多少总价，导游才能拿到同样的钱。平台实际价格要看 listing 和日期。',
  },
  tr: {
    tour: 'Tur',
    direct: 'BYZIST’te doğrudan (grup başına)',
    each4: 'Doğrudan: 4 kişilik grupta kişi başı',
    platform: 'Platformda: 4 kişi için toplam*',
    luxury: 'lüks',
    note: '*Örnek hesap: Platform, ödemenin %25–30’unu keserse, rehberin aynı ücreti alması için platform rezervasyonunun grubunuza toplam ne kadar yazması gerekir. Gerçek platform fiyatları ilana ve tarihe göre değişir.',
  },
  ru: {
    tour: 'Тур',
    direct: 'Напрямую на BYZIST (за группу)',
    each4: 'Напрямую: с человека в группе из 4',
    platform: 'На платформе: итого за 4*',
    luxury: 'люкс',
    note: '*Иллюстративный расчёт: сколько бронирование на платформе должно стоить вашей группе в общей сложности, чтобы гид получил ту же сумму, если платформа удерживает 25–30% платежа. Фактические цены на платформах зависят от предложения и даты.',
  },
  "fr": {
   "direct": "En direct sur BYZIST (par groupe)",
   "each4": "En direct : chacun dans un groupe de 4",
   "luxury": "luxe",
   "note": "*Illustration : ce qu'une réservation via une plateforme devrait facturer à votre groupe au total pour que le guide reçoive les mêmes frais, si la plateforme garde 25 à 30 % du paiement. Les prix réels des plateformes varient selon l'annonce et la date.",
   "platform": "Sur une plateforme : total pour 4*",
   "tour": "Visite"
  }
};

export function DirectVsPlatformTable({ locale }: { locale: Locale }) {
  const loc = locale;
  const labels = COMPARE_LABELS[loc];
  const prices = getPrices();
  const ids = [
    'hagia-sophia',
    'topkapi-palace',
    'full-day-istanbul',
    'basilica-cistern',
    'bazaars-tour',
    'bosphorus-yacht',
  ];
  const platformTotal = (fee: number) =>
    `${fmtMoney('EUR', Math.round(fee / 0.75))}–${fmtMoney('EUR', Math.round(fee / 0.7))}`;
  return (
    <>
      <table className="td-price-table ga-table">
        <thead>
          <tr>
            <th scope="col">{labels.tour}</th>
            <th scope="col">{labels.direct}</th>
            <th scope="col">{labels.each4}</th>
            <th scope="col">{labels.platform}</th>
          </tr>
        </thead>
        <tbody>
          {ids.map((id) => {
            const tp = priceOf(prices, id);
            const fee = tp.perGroup;
            return (
              <tr key={id}>
                <th scope="row">
                  <Link href={`/${loc}/tours/${id}`}>{TOURS[id].content[loc].name}</Link>
                </th>
                <td>{fmtMoney(tp.currency, fee)}</td>
                <td>{fmtMoney(tp.currency, fee / 4)}</td>
                <td>{platformTotal(fee)}</td>
              </tr>
            );
          })}
          {(() => {
            const tp = priceOf(prices, 'bosphorus-yacht');
            const fee = tp.luxuryGroup ?? 0;
            return (
              <tr key="bosphorus-yacht-luxury">
                <th scope="row">
                  <Link href={`/${loc}/tours/bosphorus-yacht`}>
                    {TOURS['bosphorus-yacht'].content[loc].name} ({labels.luxury})
                  </Link>
                </th>
                <td>{fmtMoney(tp.currency, fee)}</td>
                <td>{fmtMoney(tp.currency, fee / 4)}</td>
                <td>{platformTotal(fee)}</td>
              </tr>
            );
          })()}
        </tbody>
      </table>
      <p>{labels.note}</p>
    </>
  );
}

/** One contextual cross-link between the guide articles. */
const CROSS_LINK: Record<
  | 'book-direct-vs-platforms'
  | 'is-a-private-tour-guide-in-istanbul-worth-it'
  | 'best-private-tour-guide-istanbul'
  | 'how-much-does-a-private-tour-guide-in-istanbul-cost',
  Record<Locale, { text: string; link: string; after: string }>
> = {
  // Wave 12 (theme 12, search intent): the cost page is the fourth
  // guide article. It answers the price question the other three
  // assume, so all three link to it and it links back to them.
  'how-much-does-a-private-tour-guide-in-istanbul-cost': {
    en: {
      text: 'Wondering what a private guide actually costs? ',
      link: 'Here is the full price breakdown',
      after: ': per-group fees, tickets, and what changes the number.',
    },
    de: {
      text: 'Was ein privater Guide wirklich kostet? ',
      link: 'Hier ist die komplette Preisaufstellung',
      after: ': Gruppenpreise, Tickets und was die Zahl verändert.',
    },
    zh: {
      text: '想知道私人导游到底多少钱？',
      link: '这里有完整的价格明细',
      after: '：按组收费、门票，以及什么会改变这个数字。',
    },
    tr: {
      text: 'Özel rehberin gerçekte ne kadara geldiğini merak ediyor musunuz? ',
      link: 'İşte tam fiyat dökümü',
      after: ': grup fiyatları, biletler ve rakamı değiştirenler.',
    },
    ru: {
      text: 'Интересно, сколько на самом деле стоит частный гид? ',
      link: 'Вот полный разбор цен',
      after: ': цены за группу, билеты и то, от чего зависит сумма.',
    },
    "fr": {
     "after": " : tarifs par groupe, billets, et ce qui change le chiffre.",
     "link": "Voici le détail complet des prix",
     "text": "Vous vous demandez ce qu'un guide privé coûte vraiment ? "
    }
  },
  'book-direct-vs-platforms': {
    en: {
      text: 'Booking this guide? Before you pay, ',
      link: 'compare booking direct vs through a platform',
      after: ': the same tour, two very different receipts.',
    },
    de: {
      text: 'Diesen Guide buchen? Vergleichen Sie vor dem Bezahlen ',
      link: 'Direktbuchung und Plattformbuchung',
      after: ': dieselbe Tour, zwei sehr unterschiedliche Rechnungen.',
    },
    zh: {
      text: '准备预订这位导游？付款前先',
      link: '比较直接预订与通过平台预订',
      after: '：同一趟行程，两张很不同的账单。',
    },
    tr: {
      text: 'Bu rehberle tur yapacak mısınız? Ödemeden önce ',
      link: 'doğrudan rezervasyon ile platform rezervasyonunu karşılaştırın',
      after: ': aynı tur, iki çok farklı fatura.',
    },
    ru: {
      text: 'Собираетесь бронировать этого гида? Перед оплатой ',
      link: 'сравните прямое бронирование и бронирование через платформу',
      after: ': тот же тур, а чеки очень разные.',
    },
    "fr": {
     "after": " : la même visite, deux reçus très différents.",
     "link": "comparez la réservation directe et celle via une plateforme",
     "text": "Vous réservez ce guide ? Avant de payer, "
    }
  },
  'is-a-private-tour-guide-in-istanbul-worth-it': {
    en: {
      text: 'Not sure a private guide is worth it in the first place? ',
      link: 'Here is the honest maths',
      after: ' on what the fee buys: and when to skip it.',
    },
    de: {
      text: 'Noch unsicher, ob sich ein privater Guide überhaupt lohnt? ',
      link: 'Hier ist die ehrliche Rechnung',
      after: ': was die Gebühr kauft, und wann Sie sie sich sparen können.',
    },
    zh: {
      text: '还不确定私人导游到底值不值得？',
      link: '这里有一笔诚实的账',
      after: '：这笔费用买到了什么：以及什么时候可以省下它。',
    },
    tr: {
      text: 'Özel rehber tutmaya değer mi, hâlâ kararsız mısınız? ',
      link: 'İşte dürüst hesap',
      after: ': ücret neyi karşılar, ne zaman hiç tutmamalı.',
    },
    ru: {
      text: 'Всё ещё не уверены, стоит ли вообще брать частного гида? ',
      link: 'Вот честная математика',
      after: ' за что вы платите и когда от этого можно спокойно отказаться.',
    },
    "fr": {
     "after": " sur ce que les frais achètent, et quand s'en passer.",
     "link": "Voici les chiffres honnêtes",
     "text": "Vous n'êtes pas sûr qu'un guide privé vaille le coup, au départ ? "
    }
  },
  // Wave 7 (theme 7, internal linking): the best-guide page is the
  // money page for "best private tour guide in Istanbul" and had one
  // inbound link (from /guide). The other two guide pages link to it
  // now, so it has three. Copy fits both source pages (worth-it and
  // book-direct): it asks what "best" means, then answers with the
  // page's own checklist (licence, decades, verifiable reviews).
  'best-private-tour-guide-istanbul': {
    en: {
      text: 'Wondering who counts as the best guide in Istanbul? ',
      link: 'Here is what "best" means',
      after: ': licence, decades on these streets, and reviews you can verify.',
    },
    de: {
      text: 'Was heißt „bester Guide“ in Istanbul eigentlich? ',
      link: 'Hier steht, was „bester“ bedeutet',
      after: ': Lizenz, Jahrzehnte auf diesen Straßen und Bewertungen, die Sie selbst prüfen können.',
    },
    zh: {
      text: '想知道伊斯坦布尔“最好”的导游到底指什么？',
      link: '这里写了“最好”的意思',
      after: '：执照、在这些街上带团的年头、可以自己查到的评价。',
    },
    tr: {
      text: 'İstanbul’da "en iyi" rehber ne demek, merak ediyor musunuz? ',
      link: 'İşte "en iyi"nin gerçek anlamı',
      after: ': lisans, bu sokaklarda geçen on yıllar ve kendiniz doğrulayabileceğiniz yorumlar.',
    },
    ru: {
      text: 'Интересно, что означает «лучший» гид в Стамбуле? ',
      link: 'Вот что значит «лучший»',
      after: ': лицензия, десятилетия на этих улицах и отзывы, которые можно проверить самому.',
    },
    "fr": {
     "after": " : licence, des décennies dans ces rues et des avis que vous pouvez vérifier vous-même.",
     "link": "Voici ce que « meilleur » veut dire",
     "text": "Vous vous demandez ce que « meilleur » veut dire pour un guide à Istanbul ? "
    }
  },
};

export function GuideCrossLink({
  locale,
  target,
}: {
  locale: Locale;
  target:
    | 'book-direct-vs-platforms'
    | 'is-a-private-tour-guide-in-istanbul-worth-it'
    | 'best-private-tour-guide-istanbul'
    | 'how-much-does-a-private-tour-guide-in-istanbul-cost';
}) {
  const c = CROSS_LINK[target][locale];
  return (
    <p>
      {c.text}
      <Link href={`/${locale}/${target}`}>{c.link}</Link>
      {c.after}
    </p>
  );
}

/** Direct-booking + tour links rendered on the comparison page. */
const BOOKING_LINK_LABELS: Record<Locale, { lead: string; book: string; tours: string }> = {
  en: { lead: 'Ready when you are:', book: 'Book direct on the booking page', tours: 'or go straight to a tour' },
  de: { lead: 'Bereit, wenn Sie es sind:', book: 'Direkt auf der Buchungsseite buchen', tours: 'oder direkt zu einer Tour' },
  zh: { lead: '随时可以开始：', book: '在预订页直接预订', tours: '或直接前往某条行程' },
  tr: { lead: 'Hazır olduğunuzda:', book: 'Rezervasyon sayfasından doğrudan rezerve edin', tours: 'veya doğrudan bir tura gidin' },
  ru: { lead: 'Когда будете готовы:', book: 'Бронируйте напрямую на странице бронирования', tours: 'или перейдите сразу к туру' },
  "fr": {
   "book": "Réservez en direct sur la page de réservation",
   "lead": "Quand vous êtes prêt :",
   "tours": "ou allez directement à une visite"
  }
};

export function BookingLinks({ locale }: { locale: Locale }) {
  const loc = locale;
  const labels = BOOKING_LINK_LABELS[loc];
  const tourIds = ['hagia-sophia', 'full-day-istanbul', 'bosphorus-yacht'];
  return (
    <p>
      {labels.lead}{' '}
      <Link href={`/${loc}/booking`}>{labels.book}</Link>
      {': '}
      {labels.tours}:{' '}
      {tourIds.map((id, i) => (
        <span key={id}>
          {i > 0 ? ' · ' : ''}
          <Link href={`/${loc}/tours/${id}`}>{TOURS[id].content[loc].name}</Link>
        </span>
      ))}
      .
    </p>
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
    // Wave 5 (theme 5): Article is a CreativeWork — inLanguage pins
    // the page's locale on this locale's markup.
    inLanguage: loc,
    // Wave 6 (theme 6): the author is a reference to the single Person
    // @id declared on /guide, not an inline re-declaration — name + url
    // stay per Google's Article documentation.
    author: {
      '@id': PERSON_ID,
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
          {/* Wave 6 (theme 6): visible byline — Google's "Who". */}
          <AuthorByline locale={loc} />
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
            {/* Wave 9 (theme 9): visible "Last updated", reading the
                same honest per-section date as the sitemap (lib/seo.ts
                SECTION_LASTMOD). Freshness is what RAG engines reward;
                the date moves only when the section's data changes. */}
            <p className="di-source-line">
              {DISCOVER_PAGE[loc].updatedLabel}: {formatUpdatedDate(SECTION_LASTMOD.guidePages, loc)}
            </p>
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
