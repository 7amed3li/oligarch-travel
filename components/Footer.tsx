import Link from 'next/link';
import Logo from './Logo';
import { type Locale } from '@/data/tours';
import { CULTURE_TOPICS, DISCOVER_UI } from '@/data/discover';
import { ARIA } from '@/lib/aria';
import { waUrlForPath } from '@/lib/whatsapp';

const WA_PATH =
  'M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.53 7.34C9.36 7.34 9.09 7.4 8.87 7.65C8.65 7.89 8.02 8.49 8.02 9.71C8.02 10.93 8.91 12.11 9.03 12.28C9.15 12.44 10.74 15 13.25 16C15.34 16.83 15.77 16.66 16.22 16.62C16.67 16.58 17.67 16.02 17.88 15.44C18.09 14.85 18.09 14.35 18.03 14.24C17.96 14.14 17.8 14.08 17.55 13.96C17.3 13.83 16.08 13.23 15.85 13.15C15.63 13.06 15.46 13.02 15.3 13.27C15.13 13.51 14.66 14.08 14.51 14.24C14.37 14.41 14.22 14.43 13.97 14.31C13.73 14.18 12.93 13.92 11.99 13.08C11.26 12.42 10.76 11.61 10.62 11.37C10.47 11.12 10.6 11 10.73 10.87C10.84 10.76 10.98 10.58 11.1 10.44C11.23 10.3 11.27 10.19 11.35 10.03C11.43 9.86 11.39 9.72 11.33 9.6C11.27 9.47 10.78 8.27 10.58 7.78C10.38 7.3 10.18 7.36 10.03 7.35C9.88 7.34 9.71 7.34 9.53 7.34Z';


const GUIDE_LINKS: Record<Locale, { best: string; cost: string; direct: string; chinese: string }> = {
  en: { best: 'Best private tour guide in Istanbul', cost: 'Private guide cost in Istanbul', direct: 'Book direct or through a platform', chinese: 'Chinese-speaking guide in Istanbul' },
  de: { best: 'Bester privater Reiseführer in Istanbul', cost: 'Kosten für einen privaten Guide in Istanbul', direct: 'Direkt buchen oder über eine Plattform', chinese: 'Chinesischsprachiger Guide in Istanbul' },
  zh: { best: '伊斯坦布尔最好的私人导游', cost: '伊斯坦布尔私人导游费用', direct: '直接预订还是平台预订', chinese: '伊斯坦布尔中文导游' },
  tr: { best: "İstanbul'da en iyi özel rehber", cost: 'İstanbul özel rehber fiyatı', direct: 'Doğrudan mı platformdan mı rezervasyon', chinese: "İstanbul'da Çince konuşan rehber" },
  ru: { best: 'Лучший частный гид в Стамбуле', cost: 'Сколько стоит частный гид в Стамбуле', direct: 'Бронировать напрямую или через платформу', chinese: 'Китайскоязычный гид в Стамбуле' },
  fr: { best: 'Meilleur guide privé à Istanbul', cost: "Prix d'un guide privé à Istanbul", direct: 'Réserver en direct ou via une plateforme', chinese: 'Guide sinophone à Istanbul' },
};

const DESIGNER_CREDIT: Record<Locale, { before: string; after: string }> = {
  en: { before: 'Designed and developed by ', after: '' },
  de: { before: 'Design und Entwicklung von ', after: '' },
  zh: { before: '由 ', after: ' 设计与开发' },
  tr: { before: '', after: ' tarafından tasarlandı ve geliştirildi' },
  ru: { before: 'Дизайн и разработка: ', after: '' },
  fr: { before: 'Conçu et développé par ', after: '' },
};

const AGENCY_UI: Record<Locale, { title: string; address: string; phone: string; email: string }> = {
  en: { title: 'Agency contact', address: 'Address', phone: 'Phone', email: 'Email' },
  de: { title: 'Agenturkontakt', address: 'Adresse', phone: 'Telefon', email: 'E-Mail' },
  zh: { title: '旅行社联系方式', address: '地址', phone: '电话', email: '邮箱' },
  tr: { title: 'Acente iletişim bilgileri', address: 'Adres', phone: 'Telefon', email: 'E-posta' },
  ru: { title: 'Контакты агентства', address: 'Адрес', phone: 'Телефон', email: 'Эл. почта' },
  fr: { title: "Coordonnées de l'agence", address: 'Adresse', phone: 'Téléphone', email: 'E-mail' },
};

function IconTile({ children }: { children: React.ReactNode }) {
  return (
    <span className="ft-icon" aria-hidden="true">
      {children}
    </span>
  );
}

function ExternalArrow() {
  return (
    <span className="ft-arrow" aria-hidden="true">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17L17 7" />
        <path d="M9 7h8v8" />
      </svg>
    </span>
  );
}

export default function Footer({ locale, u, segment = '' }: { locale: Locale; u: any; segment?: string }) {
  const base = `/${locale}`;
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className="site">
      <div className="wrap">
        {/* Ergin (2026-11-24): the WhatsApp channel promotion must be on
            EVERY page: it lives in the footer so tours and booking
            pages carry it too, not just home and guide. */}
        <div className="gp-chan-band ft-chan-band">
          <div className="gp-chan-copy">
            <p className="hp-chan-kicker">{u.chan_kicker}</p>
            <p className="chan-headline">{u.chan_headline}</p>
            <h2>SULTANAHMET INFO</h2>
            <p className="hp-chan-sub">{u.chan_sub}</p>
            <p className="chan-intro">{u.chan_intro}</p>
            <ul className="chan-list">
              {u.chan_items.map((it: string) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <p className="chan-tag">{u.chan_tag}</p>
          </div>
          <a
            href="https://whatsapp.com/channel/0029Vb8WypN0wajq3OxenC1U"
            target="_blank"
            rel="noopener noreferrer"
            className="gp-chan-btn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={WA_PATH} />
            </svg>
            <span>{u.chan_btn}</span>
          </a>
        </div>

        <div className="ft-grid">
          <div className="ft-brand">
            <Logo />
            <p className="ft-tagline">{u.hero_kicker}</p>
            <p>{u.footer_line}</p>
            <p>{u.spelling_line}</p>
          </div>

          <nav className="ft-col ft-nav" aria-label={ARIA[locale].footer}>
            <h4>{u.nav_tours}</h4>
            <div className="ft-nav-links">
              <Link href={`${base}#builder`}>{u.tours_title}</Link>
              <Link href={`${base}/guide`}>{u.nav_about}</Link>
              <Link href={`${base}/press`}>{u.nav_press}</Link>
              <Link href={`${base}#reviews`}>{u.nav_reviews}</Link>
              <Link href={`${base}/booking`}>{u.booking}</Link>
              <Link href={`${base}/best-private-tour-guide-istanbul`}>{GUIDE_LINKS[locale].best}</Link>
              <Link href={`${base}/how-much-does-a-private-tour-guide-in-istanbul-cost`}>{GUIDE_LINKS[locale].cost}</Link>
              <Link href={`${base}/book-direct-vs-platforms`}>{GUIDE_LINKS[locale].direct}</Link>
              <Link href={`${base}/istanbul-chinese-speaking-guide`}>{GUIDE_LINKS[locale].chinese}</Link>
            </div>
          </nav>

          <div className="ft-col ft-discover">
            <h4>{DISCOVER_UI[locale].title}</h4>
            {/* Footer lists stay short (five featured topics, in the
                data file's own order); the full set of articles lives
                on the Discover index, linked by the closing row. */}
            <div className="ft-nav-links">
              {CULTURE_TOPICS.slice(0, 5).map((t) => (
                <Link key={t.id} href={`${base}/discover-istanbul/${t.id}`}>
                  {t.title[locale]}
                </Link>
              ))}
              <Link className="ft-disc-more" href={`${base}/discover-istanbul`}>
                <span>{DISCOVER_UI[locale].pageLink}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 12h15" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="ft-col ft-contact">
            <h4>{u.nav_contact}</h4>
            <div className="ft-list">
              <a className="ft-row" href={waUrlForPath(locale, segment)} target="_blank" rel="noopener noreferrer">
                <IconTile>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d={WA_PATH} />
                  </svg>
                </IconTile>
                <span className="ft-row-text">
                  <small>{u.phone_label}</small>
                  <b>+90 555 325 55 65</b>
                </span>
                <ExternalArrow />
              </a>

              <a className="ft-row" href={`/${locale}/guide#contact`}>
                <IconTile>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="M3.5 7.5l8.5 6 8.5-6" />
                  </svg>
                </IconTile>
                <span className="ft-row-text">
                  <small>{u.nav_contact}</small>
                  <b>{u.footer_form}</b>
                </span>
                <ExternalArrow />
              </a>

              <a
                className="ft-row"
                href="https://instagram.com/byz_ist"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconTile>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </IconTile>
                <span className="ft-row-text">
                  <small>{u.instagram_label}</small>
                  <b>@byz_ist</b>
                </span>
                <ExternalArrow />
              </a>
            </div>
          </div>
        </div>

        <div className="ft-agency">
          <div className="ft-agency-logos">
            <Logo />
            <span className="ft-agency-divider" aria-hidden="true" />
            <a href="https://oligarchtour.com/" target="_blank" rel="noopener noreferrer" aria-label="Oligarch Tour">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/logo-oligarch-tour.webp" alt="Oligarch Tour" width={550} height={133} loading="lazy" />
            </a>
          </div>
          <p className="ft-tursab">
            {/* TÜRSAB DDS instructions: plain link, NO rel=noreferrer,
                so the verification page receives this site as referrer. */}
            <a href="https://www.tursab.org.tr/tr/ddsv" target="_blank" aria-label="TÜRSAB Digital Verification System, Licence Nr 14998">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={locale === 'tr' ? '/img/tursab-dds-14998.png' : '/img/tursab-dvs-14998.png'}
                alt={locale === 'tr' ? 'TÜRSAB Dijital Doğrulama Sistemi, Belge No 14998' : 'TÜRSAB Digital Verification System, Licence Nr 14998'}
                width={290}
                height={132}
                loading="lazy"
              />
            </a>
          </p>
          <h4>{AGENCY_UI[locale].title}</h4>
          <address className="ft-agency-grid">
            <span>
              <small>{AGENCY_UI[locale].address}</small>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Dugmeciler+Mah.+8.+Gul+Sk.+No%3A8+Eyupsultan+Istanbul"
                target="_blank"
                rel="noopener noreferrer"
              >
                Dugmeciler Mah. 8. Gul Sk. No:8 Eyupsultan-İSTANBUL
              </a>
            </span>
            <span>
              <small>{AGENCY_UI[locale].phone}</small>
              <a href="tel:+905553255565">+90 555 325 55 65</a>
            </span>
            <span>
              <small>WhatsApp</small>
              <a href={waUrlForPath(locale, segment)} target="_blank" rel="noopener noreferrer">
                +90 555 325 55 65
              </a>
            </span>
            <span>
              <small>Instagram</small>
              <a href="https://instagram.com/byz_ist" target="_blank" rel="noopener noreferrer">
                @byz_ist
              </a>
            </span>
            <span>
              <small>WeChat</small>
              <b>+905462508595</b>
            </span>
          </address>
        </div>

        <div className="ft-bottom">
          <span>&copy; {year} BYZIST</span>
          <span className="ft-credit">
            {DESIGNER_CREDIT[locale].before}
            <a href={`https://www.hamedmohamed.dev/${locale === 'tr' ? 'tr' : 'en'}`} rel="author">
              Hamed Mohamed
            </a>
            {DESIGNER_CREDIT[locale].after}
          </span>
        </div>
      </div>
    </footer>
  );
}
