// Press / media page shell (SEO sprint wave 8, theme 8: digital PR).
// Renders the PRESS_PAGE data: story, facts, cite rules, price
// table + review cards (both from the site's own data), logo
// download, and the WhatsApp contact route. Schema is WebPage +
// BreadcrumbList: this is a business information page, not an
// article, so there is no author byline and no Article node.
import Link from 'next/link';
import { WHATSAPP_CHANNEL_URL } from '@/data/links';
import { PRESS_PAGE } from '@/data/press';
import type { Locale } from '@/data/tours';
import { ReviewsBlock, TourPriceTable } from '@/components/GuideArticle';
import { ARIA } from '@/lib/aria';
import { waGreetingUrl } from '@/lib/whatsapp';
import {
  AGENCY_ID,
  SITE_URL,
  breadcrumbJsonLd,
  jsonLdString,
} from '@/lib/schema';

const HOME_LABEL: Record<Locale, string> = {
  en: 'Home',
  de: 'Startseite',
  zh: '首页',
  tr: 'Ana Sayfa',
  ru: 'Главная',
  fr: 'Accueil',
};

export default function PressPage({ locale }: { locale: Locale }) {
  const loc = locale;
  const def = PRESS_PAGE;
  const url = `${SITE_URL}/${loc}/${def.slug}`;
  const sections = def.sections[loc];

  const pageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url,
    url,
    name: def.seoTitle[loc],
    description: def.seoDesc[loc],
    inLanguage: loc,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': AGENCY_ID },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(pageLd) }}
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

      <div className="gp-head">
        <div className="wrap">
          <nav className="crumb" aria-label={ARIA[loc].breadcrumb}>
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

          {sections.slice(0, 3).map((s) => (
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
            </section>
          ))}

          <h2 className="ga-h2">{def.priceTitle[loc]}</h2>
          <TourPriceTable locale={loc} />

          <h2 className="ga-h2">{def.reviewsTitle[loc]}</h2>
          <ReviewsBlock locale={loc} />

          {sections.slice(3).map((s) => (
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
            </section>
          ))}

          <div className="di-article-foot">
            <p>
              <a href="/img/byzist-logo.png" download>
                {def.logoDownload[loc]}
              </a>
              {' · '}
              <Link href={`/${loc}/guide`}>{def.guidePhotos[loc]}</Link>
            </p>
            <a
              href={waGreetingUrl(loc)}
              target="_blank"
              rel="noopener noreferrer"
              className="gp-btn-primary"
            >
              <span>WhatsApp · +90 555 325 55 65</span>
            </a>
            <a
              href={WHATSAPP_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="gp-btn-secondary"
            >
              <span>{def.channelLabel[loc]}</span>
            </a>
          </div>
        </div>
      </article>
    </>
  );
}
