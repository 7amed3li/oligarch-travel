'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import Flag from './Flag';
import { useCart } from './CartProvider';
import { LOCALES, type Locale } from '@/data/tours';
import { DISP_CURS } from '@/lib/cart';
import { ARIA } from '@/lib/aria';
import { waUrlForPath } from '@/lib/whatsapp';

const LANG_LABEL: Record<Locale, string> = { en: 'EN', de: 'DE', zh: '中文', tr: 'TR',
ru: "RU",
"fr": "FR" };
const LANG_NAME: Record<Locale, string> = { en: 'English', de: 'Deutsch', zh: '中文', tr: 'Türkçe',
ru: "Русский",
"fr": "Français" };
const CUR_NOTE: Record<Locale, string> = {
  en: 'Converted prices are indicative. Booking is confirmed in euros.',
  de: 'Umgerechnete Preise sind Richtwerte. Die Buchung wird in Euro bestätigt.',
  zh: '换算价格仅供参考。预订以欧元确认。',
  tr: 'Çevrilen fiyatlar bilgilendirme amaçlıdır. Rezervasyon euro ile onaylanır.',
  ru: 'Цены в другой валюте ориентировочные. Бронирование подтверждается в евро.',
  fr: 'Les prix convertis sont indicatifs. La réservation est confirmée en euros.',
};

export default function Header({
  locale,
  u,
  segment,
}: {
  locale: Locale;
  u: any;
  segment: string; // fallback only: path after /{locale}/ as rendered on the server
}) {
  const { count, currency, setCurrency } = useCart();
  const router = useRouter();
  const curRef = useRef<HTMLDetailsElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const base = `/${locale}`;
  const langRef = useRef<HTMLDetailsElement>(null);
  // Language links must target the page the visitor is on NOW. The layout's
  // segment prop is frozen at the first page load (the shared layout is not
  // re-rendered on client-side navigation), so after browsing from the
  // homepage it still pointed at the locale homepage. usePathname() tracks
  // the live route instead; the segment prop remains as a fallback for
  // unprefixed pages.
  const pathname = usePathname();
  const liveSegment = (() => {
    if (!pathname || pathname === '/') return '';
    if (pathname === base) return '';
    if (pathname.startsWith(base + '/')) return pathname.slice(base.length + 1);
    return segment;
  })();
  // Query string + hash are not part of usePathname(); mirror them from the
  // address bar so a language switch preserves them.
  const [suffix, setSuffix] = useState('');
  useEffect(() => {
    const s = window.location.search + window.location.hash;
    setSuffix((prev) => (prev === s ? prev : s));
  });

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (langRef.current?.open && !langRef.current.contains(target)) {
        langRef.current.removeAttribute('open');
      }
      if (curRef.current?.open && !curRef.current.contains(target)) {
        curRef.current.removeAttribute('open');
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        langRef.current?.removeAttribute('open');
        curRef.current?.removeAttribute('open');
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header className="site">
      <div className="wrap header-in">
        <Link href={base} aria-label="BYZIST" className="header-logo-link">
          <Logo />
        </Link>
        <nav className="main">
          <Link href={`${base}#builder`}>{u.nav_tours}</Link>
          <Link href={`${base}/discover-istanbul`}>{u.discover_label}</Link>
          <Link href={`${base}/guide`}>{u.nav_about}</Link>
          <Link href={`${base}#reviews`}>{u.nav_reviews}</Link>
          <Link href={`${base}#contact`}>{u.nav_contact}</Link>
        </nav>
        <div className="header-actions">
          <details
            className="lang-menu cur-menu"
            ref={curRef}
            onToggle={() => {
              if (curRef.current?.open) langRef.current?.removeAttribute('open');
            }}
          >
            <summary className="lang-btn" aria-label={ARIA[locale].currency}>
              <span>{DISP_CURS.find((c) => c.code === currency)?.symbol}</span>
              <span className="cur-code">{currency}</span>
              <svg className="lang-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <div className="lang-panel">
              {DISP_CURS.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  className={c.code === currency ? 'on' : ''}
                  onClick={() => {
                    setCurrency(c.code);
                    curRef.current?.removeAttribute('open');
                    setMobileMenuOpen(false);
                    router.refresh();
                  }}
                >
                  <span className="lang-flag" aria-hidden="true">{c.symbol}</span>
                  <span className="lang-opt-name">{c.code} · {c.name}</span>
                  {c.code === currency && (
                    <svg className="lang-check" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 12.5l5 5L20 6.5" />
                    </svg>
                  )}
                </button>
              ))}
              <p className="cur-note">{CUR_NOTE[locale]}</p>
            </div>
          </details>
          <details
            className="lang-menu"
            ref={langRef}
            onToggle={() => {
              if (langRef.current?.open) curRef.current?.removeAttribute('open');
            }}
          >
            <summary className="lang-btn" aria-label={ARIA[locale].language}>
              <Flag code={locale} />
              <span className="lang-cur-full">{LANG_NAME[locale]}</span>
              <span className="lang-cur-short">{LANG_LABEL[locale]}</span>
              <svg className="lang-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <div className="lang-panel">
              {LOCALES.map((l) => (
                <Link
                  key={l}
                  className={l === locale ? 'on' : ''}
                  href={`/${l}${liveSegment ? '/' + liveSegment : ''}${suffix}`}
                  aria-current={l === locale ? 'true' : undefined}
                  onClick={() => {
                    langRef.current?.removeAttribute('open');
                    setMobileMenuOpen(false);
                  }}
                >
                  <Flag code={l} />
                  <span className="lang-opt-name">{LANG_NAME[l]}</span>
                  {l === locale && (
                    <svg className="lang-check" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 12.5l5 5L20 6.5" />
                    </svg>
                  )}
                </Link>
              ))}
            </div>
          </details>
          <Link className="cart-link" href={count > 0 ? `${base}/booking` : `${base}#builder`} onClick={() => setMobileMenuOpen(false)}>
            {u.booking}
            {count > 0 ? ` (${count})` : ''}
          </Link>
          <button
            type="button"
            className="mobile-toggle"
            aria-label={ARIA[locale].toggleMenu}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <nav className="mobile-nav" aria-label={ARIA[locale].mobileNav}>
          <div className="wrap mobile-nav-in">
            <Link href={`${base}#builder`} onClick={() => setMobileMenuOpen(false)}>
              {u.nav_tours}
            </Link>
            <Link href={`${base}/discover-istanbul`} onClick={() => setMobileMenuOpen(false)}>
              {u.discover_label}
            </Link>
            <Link href={`${base}/guide`} onClick={() => setMobileMenuOpen(false)}>
              {u.nav_about}
            </Link>
            <Link href={`${base}#reviews`} onClick={() => setMobileMenuOpen(false)}>
              {u.nav_reviews}
            </Link>
            <Link href={`${base}#contact`} onClick={() => setMobileMenuOpen(false)}>
              {u.nav_contact}
            </Link>
            <a
              href={waUrlForPath(locale, liveSegment)}
              target="_blank"
              rel="noopener"
              className="mobile-wa-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              WhatsApp: +90 555 325 55 65
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
