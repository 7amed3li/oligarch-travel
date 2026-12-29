import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import GuideShowcase from '@/components/GuideShowcase';
import TabiiFeature from '@/components/TabiiFeature';
import ContactForm from '@/components/ContactForm';
import { PROFILE_LINKS } from '@/data/links';
import { GUIDE_BIO, GUIDE_FIELD_PHOTOS, GUIDE_FIELD_TITLE } from '@/data/guide';
import { GUIDE_PAGES } from '@/data/guides';
import { LOCALES, UI, type Locale } from '@/data/tours';
import { altFor, ogLocale } from '@/lib/seo';
import { breadcrumbJsonLd, guidePersonJsonLd, jsonLdString, profilePageJsonLd } from '@/lib/schema';
import { ARIA } from '@/lib/aria';
import { waGreetingUrl } from '@/lib/whatsapp';

// Weekly ISR: public pages are prerendered and revalidated
// every 7 days instead of rendering on every request.
export const revalidate = 604800;

const PAGE_COPY: Record<
  Locale,
  {
    home: string;
    ctaKicker: string;
    ctaHeadline: string;
    ctaSub: string;
    chanKicker: string;
    chanSub: string;
    chanBtn: string;
    chanHeadline: string;
    chanIntro: string;
    chanItems: string[];
    chanTag: string;
    // Wave 7 (theme 7, internal linking): heading for the list of
    // Ergin's guide pages on his bio page (the author page lists the
    // person's articles — Simon White).
    guidesTitle: string;
  }
> = {
  en: {
    home: 'Home',
    ctaKicker: 'Direct with your guide · TÜRSAB 14998',
    ctaHeadline: 'Ready to walk Istanbul with Ergin?',
    ctaSub: 'Browse private tours across Sultanahmet or confirm dates personally on WhatsApp.',
    chanKicker: "BEST WHATSAPP CHANNEL",
    chanSub: "Up-to-date information from Istanbul's Historic Peninsula.",
    chanBtn: 'Follow the channel',
    chanHeadline: 'FOLLOW BEFORE YOU EXPLORE ISTANBUL!',
    chanIntro: 'The up-to-date information you need while planning your Istanbul trip is here:',
    chanItems: ['Museums and mosques', 'Visiting hours and entry information', 'Temporary closures', 'Official announcements', 'Latest news from the Historic Peninsula'],
    chanTag: 'FOLLOW • STAY UP TO DATE • SHARE',
    guidesTitle: 'Guides by Ergin',
  },
  de: {
    home: 'Startseite',
    ctaKicker: 'Direkt beim Guide · TÜRSAB 14998',
    ctaHeadline: 'Bereit für Istanbul mit Ergin?',
    ctaSub: 'Schauen Sie sich die privaten Touren durch Sultanahmet an, oder stimmen Sie Ihren Wunschtermin direkt per WhatsApp mit Ergin ab.',
    chanKicker: 'BESTER WHATSAPP-KANAL',
    chanSub: 'Aktuelle Informationen von der Historischen Halbinsel Istanbuls.',
    chanBtn: 'Kanal folgen',
    chanHeadline: 'FOLGEN SIE, BEVOR SIE ISTANBUL ENTDECKEN!',
    chanIntro: 'Die aktuellen Informationen, die Sie zur Planung Ihrer Istanbul-Reise brauchen, finden Sie hier:',
    chanItems: ['Museen und Moscheen', 'Öffnungszeiten und Eintrittsinformationen', 'Vorübergehende Schließungen', 'Offizielle Ankündigungen', 'Aktuelle Nachrichten von der Historischen Halbinsel'],
    chanTag: 'FOLGEN • AKTUELL BLEIBEN • TEILEN',
    guidesTitle: 'Guides von Ergin',
  },
  zh: {
    home: '首页',
    ctaKicker: '导游直订 · TÜRSAB 14998',
    ctaHeadline: '准备好与 Ergin 一起探索伊斯坦布尔了吗？',
    ctaSub: '看看苏丹艾哈迈德区的私人行程，或者直接在 WhatsApp 上和 Ergin 确认日期。',
    chanKicker: '最佳 WHATSAPP 频道',
    chanSub: '来自伊斯坦布尔历史半岛的最新信息。',
    chanBtn: '关注频道',
    chanHeadline: '探索伊斯坦布尔之前，先关注！',
    chanIntro: '规划伊斯坦布尔之旅所需的最新信息都在这里：',
    chanItems: ['博物馆与清真寺', '开放时间与入场信息', '临时关闭通知', '官方公告', '历史半岛最新消息'],
    chanTag: '关注 • 保持更新 • 分享',
    guidesTitle: 'Ergin 的指南',
  },
  tr: {
    home: 'Ana Sayfa',
    ctaKicker: 'Doğrudan rehberinizle · TÜRSAB 14998',
    ctaHeadline: 'İstanbul’u Ergin’le gezmeye hazır mısınız?',
    ctaSub: 'Sultanahmet turlarına bakın ya da tarihinizi WhatsApp’tan doğrudan netleştirin.',
    chanKicker: "EN İYİ WHATSAPP KANALI",
    chanSub: "İstanbul'un Tarihi Yarımadası'ndan güncel bilgiler.",
    chanBtn: 'Kanalı takip et',
    chanHeadline: "İSTANBUL'U KEŞFETMEDEN ÖNCE TAKİP EDİN!",
    chanIntro: 'İstanbul gezinizi planlarken ihtiyacınız olan güncel bilgiler burada:',
    chanItems: ['Müzeler ve camiler', 'Ziyaret saatleri ve giriş bilgileri', 'Geçici kapanışlar', 'Resmî duyurular', "Tarihi Yarımada'dan güncel haberler"],
    chanTag: 'TAKİP EDİN • GÜNCEL KALIN • PAYLAŞIN',
    guidesTitle: "Ergin'in Yazıları",
  },
  ru: {
    home: 'Главная',
    ctaKicker: 'Напрямую с вашим гидом · TÜRSAB 14998',
    ctaHeadline: 'Готовы пройтись по Стамбулу с Эргином?',
    ctaSub: 'Посмотрите частные туры по Султанахмету или подтвердите даты лично в WhatsApp.',
    chanKicker: "ЛУЧШИЙ WHATSAPP-КАНАЛ",
    chanSub: "Актуальная информация с Исторического полуострова Стамбула.",
    chanBtn: 'Подписаться на канал',
    chanHeadline: 'ПОДПИШИТЕСЬ ПЕРЕД ПОЕЗДКОЙ В СТАМБУЛ!',
    chanIntro: 'Здесь собрано всё актуальное, что понадобится при планировании поездки в Стамбул:',
    chanItems: ['Музеи и мечети', 'Часы посещения и информация о входе', 'Временные закрытия', 'Официальные объявления', 'Последние новости Исторического полуострова'],
    chanTag: 'ПОДПИСЫВАЙТЕСЬ • БУДЬТЕ В КУРСЕ • ДЕЛИТЕСЬ',
    guidesTitle: 'Статьи Эргина',
  },
  "fr": {
   "chanBtn": "Suivre la chaîne",
   "chanHeadline": "SUIVEZ AVANT D'EXPLORER ISTANBUL !",
   "chanIntro": "Les informations à jour dont vous avez besoin pour planifier votre voyage à Istanbul sont ici :",
   "chanItems": [
    "Musées et mosquées",
    "Horaires de visite et informations d'entrée",
    "Fermetures temporaires",
    "Annonces officielles",
    "Dernières nouvelles de la péninsule historique"
   ],
   "chanKicker": "MEILLEURE CHAÎNE WHATSAPP",
   "chanSub": "Des informations à jour de la péninsule historique d'Istanbul.",
   "chanTag": "SUIVRE • RESTER À JOUR • PARTAGER",
   "ctaHeadline": "Prêt à parcourir Istanbul avec Ergin ?",
   "ctaKicker": "En direct avec votre guide · TÜRSAB 14998",
   "ctaSub": "Parcourez les visites privées dans tout Sultanahmet ou confirmez vos dates personnellement sur WhatsApp.",
   "guidesTitle": "Guides par Ergin",
   "home": "Accueil"
  }
};


const GUIDE_META_DESC: Record<Locale, string> = {
  en: 'Licensed Istanbul guide Ergin Karakoyun: private tour 3 hours \u20ac180 or 6 hours \u20ac235 per group of up to 8. Sultanahmet specialist, book direct on WhatsApp.',
  de: 'Lizenzierter Istanbul-Reisef\u00fchrer Ergin Karakoyun: private Tour 3 Stunden 180 \u20ac oder 6 Stunden 235 \u20ac pro Gruppe bis 8 Personen. Sultanahmet-Spezialist, direkt per WhatsApp buchen.',
  zh: '\u4f0a\u65af\u5766\u5e03\u5c14\u6301\u8bc1\u5bfc\u6e38 Ergin Karakoyun:\u79c1\u4eba\u884c\u7a0b 3 \u5c0f\u65f6 \u20ac180,6 \u5c0f\u65f6 \u20ac235,\u6bcf\u7ec4\u6700\u591a 8 \u4eba\u3002\u82cf\u4e39\u963f\u54c8\u8fc8\u5fb7\u8001\u57ce\u4e13\u5bb6,WhatsApp \u76f4\u63a5\u9884\u8ba2\u3002',
  tr: 'Kokartl\u0131 \u0130stanbul rehberi Ergin Karakoyun: \u00f6zel tur 3 saat 180 \u20ac, 6 saat 235 \u20ac, en fazla 8 ki\u015filik grup i\u00e7in. Sultanahmet uzman\u0131, WhatsApp ile do\u011frudan rezervasyon.',
  ru: '\u041b\u0438\u0446\u0435\u043d\u0437\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u044b\u0439 \u0433\u0438\u0434 \u0432 \u0421\u0442\u0430\u043c\u0431\u0443\u043b\u0435 \u042d\u0440\u0433\u0438\u043d \u041a\u0430\u0440\u0430\u043a\u043e\u044e\u043d: \u0447\u0430\u0441\u0442\u043d\u044b\u0439 \u0442\u0443\u0440 3 \u0447\u0430\u0441\u0430 180 \u20ac \u0438\u043b\u0438 6 \u0447\u0430\u0441\u043e\u0432 235 \u20ac \u0437\u0430 \u0433\u0440\u0443\u043f\u043f\u0443 \u0434\u043e 8 \u0433\u043e\u0441\u0442\u0435\u0439. \u0421\u0443\u043b\u0442\u0430\u043d\u0430\u0445\u043c\u0435\u0442, \u0431\u0440\u043e\u043d\u044c \u043d\u0430\u043f\u0440\u044f\u043c\u0443\u044e \u0432 WhatsApp.',
  fr: 'Guide officiel \u00e0 Istanbul, Ergin Karakoyun : visite priv\u00e9e 3 heures 180 \u20ac ou 6 heures 235 \u20ac par groupe de 8 maximum. Sp\u00e9cialiste de Sultanahmet, r\u00e9servation directe sur WhatsApp.',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const loc = locale as Locale;
  const u = UI[loc];
  return {
    title: {
      en: 'Licensed Tour Guide in Istanbul, Sultanahmet: Ergin Karakoyun | BYZIST',
      de: 'Lizenzierter Reiseführer in Istanbul, Sultanahmet: Ergin Karakoyun | BYZIST',
      zh: '伊斯坦布尔持证导游 Ergin Karakoyun, 苏丹艾哈迈德老城 | BYZIST',
      tr: 'İstanbul Kokartlı Rehber, Sultanahmet: Ergin Karakoyun | BYZIST',
      ru: 'Лицензированный гид в Стамбуле, Султанахмет: Эргин Каракоюн | BYZIST',
      fr: 'Guide officiel à Istanbul, Sultanahmet : Ergin Karakoyun | BYZIST',
    }[loc],
    description: GUIDE_META_DESC[loc],
    alternates: altFor('/guide', loc),
    openGraph: { ...ogLocale(loc),
      title: u.about_title,
      description: GUIDE_META_DESC[loc],
      url: `/${loc}/guide`,
      siteName: 'BYZIST',
      type: 'website',
      images: ['/img/portrait-badge.webp'],
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  const u = UI[loc];
  const copy = PAGE_COPY[loc] ?? PAGE_COPY.en;
  const bio = GUIDE_BIO[loc];

  // Wave 6 (theme 6): the Person node now comes from lib/schema.ts
  // (guidePersonJsonLd) — one stable @id, description from this page's
  // own first about paragraph, knowsAbout/alumniOf/hasCredential/memberOf
  // from Ergin's approved bio. The ProfilePage block marks this page as
  // the author's profile page (Google's Article docs suggestion).
  const jsonLd = guidePersonJsonLd({ locale: loc, description: u.about_paras[0] });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(profilePageJsonLd()) }}
      />
      {/* Item 16: mirrors the visible breadcrumb row below. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: copy.home, url: `https://www.byzist.com/${loc}` },
              { name: u.nav_about, url: `https://www.byzist.com/${loc}/guide` },
            ]),
          ),
        }}
      />

      <div className="gp-head">
        <div className="wrap">
          <nav className="crumb" aria-label={ARIA[loc].breadcrumb}>
            <Link href={`/${loc}`}>{copy.home}</Link>
            <span className="crumb-sep" aria-hidden="true" />
            <span className="crumb-current">{u.nav_about}</span>
          </nav>
        </div>
      </div>

      <GuideShowcase
        locale={loc}
        title={u.about_title}
        paras={bio.paras}
        headingAs="h1"
        portraitSrc="/img/portrait-badge.webp"
      />

      {/* Batch E: real photos from Ergin's own tours (approved set). */}
      <section className="gp-field-sec">
        <div className="wrap">
          <h2 className="sec gp-field-title">{GUIDE_FIELD_TITLE[loc]}</h2>
          <div className="gp-field-grid">
            {GUIDE_FIELD_PHOTOS.map((p) => (
              <figure key={p.src} className="gp-field-fig">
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
        </div>
      </section>

      {/* Wave 7 (theme 7, internal linking): the author page lists
          the person's own guide pages, with their H1s as the anchor
          text. Until now the three guide pages were orphans: the
          best-guide page had zero inbound internal links, the other
          two were linked only from each other. /guide is at click
          depth 1, so this brings all three to depth 2. */}
      <section className="gp-guides-sec">
        <div className="wrap">
          <h2 className="sec gp-field-title">{copy.guidesTitle}</h2>
          <ul className="gp-guides-list">
            {GUIDE_PAGES.map((g) => (
              <li key={g.slug}>
                <Link href={`/${loc}/${g.slug}`}>{g.h1[loc]}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TRT tabii feature: restored to the guide page at Ergin's
          request (2026-11-30); tapping the programme photo opens the
          internal episode window, no external link. */}
      <section className="gp-tabii-sec">
        <div className="wrap">
          <TabiiFeature locale={loc} />
        </div>
      </section>

      <section className="gp-cta-sec">
        <div className="wrap">
          <div className="gp-cta-band">
            <div className="gp-cta-copy">
              <p className="gp-cta-kicker">{copy.ctaKicker}</p>
              <h2>{copy.ctaHeadline}</h2>
              <p className="gp-cta-sub">{copy.ctaSub}</p>
            </div>
            <div className="gp-cta-actions">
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
                href={waGreetingUrl(loc)}
                target="_blank"
                rel="noopener noreferrer"
                className="gp-btn-secondary"
              >
                <span>WhatsApp · +90 555 325 55 65</span>
              </a>
            </div>
          </div>


<div className="gp-prof-band">
            <div className="gp-chan-copy">
              <h2>{u.reviews_title}</h2>
            </div>
            <div className="gp-prof-links">
              {(
                [
                  ['TripAdvisor', PROFILE_LINKS.tripadvisor],
                  ['Viator', PROFILE_LINKS.viator],
                  ['Airbnb', PROFILE_LINKS.airbnb],
                ] as const
              ).map(([name, href]) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gp-prof-btn"
                >
                  <span>
                    {(u.view_on || 'View on {platform}').replace('{platform}', name)}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ContactForm locale={loc} u={u} />
    </>
  );
}
