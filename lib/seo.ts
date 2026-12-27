import { LOCALES, TOURS, type Locale, type TourContent } from '@/data/tours';
import { fmtMoneyIn } from '@/lib/cart';
import type { TourPrice } from '@/lib/prices';
import { formatGuideFee, guideFee, isRouteTour, routePriceText, type GuideFees } from '@/lib/routePricing';

export function altFor(path: string, loc: Locale) {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[l] = `/${l}${path}`;
  languages['x-default'] = `/en${path}`;
  return { canonical: `/${loc}${path}`, languages };
}

// Open Graph locale codes (language_TERRITORY) for each site locale.
// Wave 4 (theme 4): no page emitted og:locale at all, so a share of a DE
// (or TR/RU/FR/ZH) page told Facebook/WhatsApp/Telegram the page was in
// the default locale. The codes are standard OG values, not translated copy.
const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  de: 'de_DE',
  zh: 'zh_CN',
  tr: 'tr_TR',
  ru: 'ru_RU',
  fr: 'fr_FR',
};

/** { locale, alternateLocale } to spread into a page's openGraph object. */
export function ogLocale(loc: Locale) {
  return {
    locale: OG_LOCALE[loc],
    alternateLocale: LOCALES.filter((l) => l !== loc).map((l) => OG_LOCALE[l]),
  };
}

// Honest per-section last-updated dates (wave 1, 2026-12-08; moved here
// wave 9, theme 9, so the sitemap and the visible "Last updated" line
// share ONE source of truth and can never drift). Each date is the last
// commit that changed the data driving that section (git log). Google
// uses lastmod as a recrawl hint ONLY when it reflects a real content
// change; stamping every URL with the build date teaches Google to
// ignore the dates site-wide. Bump a section's date when its data file
// changes, never stamp all URLs with "today". A visible "Last updated"
// line on a page must always show its section's date from this map.
// Verified 2026-12-08: tours.ts 2026-12-08 (Four Seasons meeting-point
// fix), prices.json + facts.ts 2026-12-04, discover.ts 2026-12-04,
// guide.ts 2026-12-04, guides.ts 2026-12-03, home page 2026-12-03
// (home also renders the tour list + price board, so it follows tours).
// Wave 7 (2026-12-08): /guide moves to 2026-12-08, the visible
// "Guides by Ergin" section was added to the page. discover and
// guidePages stay 2026-12-08: the new contextual tour lines on
// articles and places are visible content changes dated today.
// Wave 8 (2026-12-08): new /press page (the mention kit) and the
// UNESCO source lines on 4 place pages; press dated today, discover
// stays 2026-12-08.
// Wave 9 (2026-12-08): source lines on 13 culture articles + visible
// "Last updated" on articles, places and guide pages; all three
// sections already dated today, so no date moves.
// Wave 12 (2026-12-08): new cost guide page
// (how-much-does-a-private-tour-guide-in-istanbul-cost) + cross-links
// on the best-guide and worth-it pages; guidePages already dated
// today, so no date moves.
export const SECTION_LASTMOD: Record<string, string> = {
  home: '2026-12-27',
  guide: '2026-12-11',
  guidePages: '2026-12-27',
  discover: '2026-12-08',
  tours: '2026-12-27',
  press: '2026-12-08',
};

// Locale codes for Intl date formatting (same mapping as og:locale).
const DATE_LOCALE: Record<Locale, string> = {
  en: 'en-GB',
  de: 'de-DE',
  zh: 'zh-CN',
  tr: 'tr-TR',
  ru: 'ru-RU',
  fr: 'fr-FR',
};

/** Format a YYYY-MM-DD section date for visible "Last updated" lines. */
export function formatUpdatedDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(DATE_LOCALE[locale], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00.000Z`));
}

// ---- Tour title / description / capsule generators (items 19, 20, 28) ----
// Every fact in the output comes from the same objects the page renders:
// TourContent (name/duration/group), TourPrice (data/prices.json) and the
// meetingPoint() string. Only template phrasing is localised here.

const PRIVATE_WORD: Record<Locale, string> = {
  en: 'Private',
  de: 'Privat',
  zh: '私人',
  tr: 'Özel',
  ru: "Частная",
  fr: 'Privée',
};

const PRICE_WORDS: Record<Locale, { perGroup: string; perPerson: string; free: string }> = {
  en: { perGroup: 'per group', perPerson: 'per person', free: 'Free' },
  de: { perGroup: 'pro Gruppe', perPerson: 'pro Person', free: 'Kostenlos' },
  zh: { perGroup: '每组', perPerson: '每人', free: '免费' },
  tr: { perGroup: 'grup başına', perPerson: 'kişi başı', free: 'Ücretsiz' },
  ru: {
   "free": "Бесплатно",
   "perGroup": "за группу",
   "perPerson": "с человека"
  },
  fr: { perGroup: 'par groupe', perPerson: 'par personne', free: 'Gratuit' },
};

/** Money in the price's own currency (metadata is currency-cookie-free). */
function money(price: TourPrice, n: number, loc: Locale = 'en'): string {
  return fmtMoneyIn(price.currency, n, 'EUR', loc);
}

/** Route guidance, yacht range, food package or free, from prices.json. */
export function priceText(loc: Locale, price: TourPrice, guideFees?: GuideFees): string {
  if (isRouteTour(price.id)) return routePriceText(loc, guideFees);
  const w = PRICE_WORDS[loc];
  if (price.perGroup === 0 && price.perPerson === 0) {
    // Food tour (Ergin, 2026-12-05): priceless block of the guide's
    // hours; the only figure is the optional tasting package.
    if (price.tastingPackage) {
      const pkg = formatGuideFee(loc, price.tastingPackage.amount);
      return FOOD_PRICE_TEXT[loc](
        pkg,
        formatGuideFee(loc, guideFee(3, guideFees)),
        formatGuideFee(loc, guideFee(6, guideFees)),
      );
    }
    return w.free;
  }
  if (price.luxuryGroup) {
    return YACHT_PRICE_TEXT[loc](
      money(price, price.perGroup, loc),
      money(price, price.luxuryGroup, loc),
    );
  }
  if (price.perGroup > 0) return `${money(price, price.perGroup, loc)} ${w.perGroup}`;
  return `${money(price, price.perPerson, loc)} ${w.perPerson}`;
}

// Yacht price line: label both tiers instead of a bare range, so the
// meta description and fact line say what 500 and 700 each buy.
const YACHT_PRICE_TEXT: Record<Locale, (std: string, lux: string) => string> = {
  en: (std, lux) => `standard ${std} per group, luxury ${lux} per group with drinks included`,
  de: (std, lux) => `Standard ${std} pro Gruppe, Luxus ${lux} pro Gruppe mit Getränken`,
  zh: (std, lux) => `标准游艇每组 ${std}，豪华游艇每组 ${lux}，含饮品`,
  tr: (std, lux) => `standart grup başına ${std}, içecekler dahil lüks grup başına ${lux}`,
  ru: (std, lux) => `стандартная ${std} за группу, люкс ${lux} за группу с напитками`,
  fr: (std, lux) => `standard ${std} par groupe, luxe ${lux} par groupe avec boissons incluses`,
};

// Food tour price line for metadata/facts (Ergin, 2026-12-05): the
// block carries no price; the optional package is the only figure.
const FOOD_PRICE_TEXT: Record<Locale, (pkg: string, fee3: string, fee6: string) => string> = {
  en: (pkg, fee3, fee6) => `3-hour block of your private tour (3 hours ${fee3} or 6 hours ${fee6} per group) · optional tasting package ${pkg} per person`,
  de: (pkg, fee3, fee6) => `3-Stunden-Block Ihrer privaten Tour (3 Stunden ${fee3} oder 6 Stunden ${fee6} pro Gruppe) · optionales Verkostungspaket ${pkg} pro Person`,
  zh: (pkg, fee3, fee6) => `私人行程中的 3 小时整段（3 小时每组 ${fee3}，6 小时每组 ${fee6}）· 可选品尝套餐每人 ${pkg}`,
  tr: (pkg, fee3, fee6) => `Özel turunuzda 3 saatlik blok (grup başına 3 saat ${fee3} veya 6 saat ${fee6}) · isteğe bağlı tadım paketi kişi başı ${pkg}`,
  ru: (pkg, fee3, fee6) => `Блок на 3 часа в вашем частном туре (3 часа ${fee3} или 6 часов ${fee6} за группу) · необязательный дегустационный пакет ${pkg} с человека`,
  fr: (pkg, fee3, fee6) => `Bloc de 3 heures dans votre visite privée (3 heures ${fee3} ou 6 heures ${fee6} par groupe) · forfait dégustation optionnel ${pkg} par personne`,
};

/** A tour is private when its own (EN) group copy says so — data-driven. */
function isPrivateTour(slug: string): boolean {
  return (TOURS[slug]?.content.en.group ?? '').startsWith('Private');
}

/**
 * Item 20: commercial title — "Private" lead where the tour is private,
 * the tour's own name, a tour word where the name lacks one, brand suffix.
 * e.g. "Private Hagia Sophia Tour | BYZIST".
 */
export function tourTitle(loc: Locale, slug: string, content: TourContent): string {
  let core = content.name;
  if (isPrivateTour(slug)) {
    const pw = PRIVATE_WORD[loc];
    const hasPrivate = loc === 'fr' ? /priv/i.test(core) : core.includes(pw) || core.includes('Privat');
    if (!hasPrivate) {
      core = loc === 'zh' ? `${pw}${core}` : `${pw} ${core}`;
    }
  }
  if (loc === 'en' && !/tour/i.test(core)) core += ' Tour';
  if (loc === 'de' && !/tour/i.test(core)) core += '-Tour';
  if (loc === 'zh' && !core.includes('之旅') && !core.includes('游')) core += '之旅';
  if (loc === 'tr' && !/tur/i.test(core)) core += ' Turu';
  if (loc === 'ru' && !/экскурси|тур|прогулк|презентаци/i.test(core)) core += ': экскурсия';
  if (loc === 'fr' && !/visite|croisière|excursion/i.test(core)) core += ' : visite guidée';
  // Wave 3 (theme 3, local SEO): every tour title names the city.
  // "City + service in titles" is a top local-organic factor
  // (Whitespark 2026 via this wave's sources), and BYZIST titles
  // carried no city term at all — only Sultanahmet in the
  // description's meeting point. Each locale uses its own natural
  // form; a tour whose name already contains the city is left alone.
  const CITY_WORD: Record<Locale, string> = {
    en: 'Istanbul',
    de: 'Istanbul',
    zh: '伊斯坦布尔',
    tr: 'İstanbul',
    ru: 'Стамбул',
    fr: 'Istanbul',
  };
  if (!core.includes(CITY_WORD[loc])) {
    switch (loc) {
      case 'tr':
        core = `İstanbul'da ${core}`;
        break;
      case 'ru':
        core = `${core} в Стамбуле`;
        break;
      case 'zh':
        core = `伊斯坦布尔${core}`;
        break;
      case 'fr':
        core = `${core} à Istanbul`;
        break;
      default:
        core = `${core} in Istanbul`;
    }
  }
  return `${core} | BYZIST`;
}

/**
 * Item 19: factual meta description — guide, duration, group, price and
 * meeting point, all from the page's own data. Seasonal tours (no
 * published price) omit the price segment entirely.
 */
export function tourDescription(
  loc: Locale,
  slug: string,
  content: TourContent,
  price: TourPrice,
  meeting: string,
  seasonal: boolean,
  guideFees?: GuideFees,
): string {
  const facts = [content.duration, content.group];
  if (!seasonal) facts.push(priceText(loc, price, guideFees));
  const f = facts.join(', ');
  switch (loc) {
    case 'de':
      return `${content.name} mit dem lizenzierten Guide Ergin Karakoyun, ${f}. Treffpunkt: ${meeting}.`;
    case 'zh':
      return `${content.name}：持证导游 Ergin Karakoyun 带队：${f}。集合地点：${meeting}。`;
    case 'tr':
      return `${content.name}, lisanslı rehber Ergin Karakoyun ile: ${f}. Buluşma noktası: ${meeting}.`;
    case 'ru':
      return `${content.name} с лицензированным гидом Эргином Каракоюном: ${f}. Место встречи: ${meeting}.`;
    case 'fr':
      return `${content.name} avec le guide agréé Ergin Karakoyun, ${f}. Point de rendez-vous : ${meeting}.`;
    default:
      return `${content.name} with licensed guide Ergin Karakoyun, ${f}. Meeting point: ${meeting}.`;
  }
}

/**
 * Item 28: the compact answer-capsule line rendered under the tour H1 —
 * who (the licensed guide), price, duration and meeting point in one
 * self-contained line, from the same data objects as the page body.
 */
export function tourFactLine(
  loc: Locale,
  slug: string,
  content: TourContent,
  price: TourPrice,
  meeting: string,
  seasonal: boolean,
  guideFees?: GuideFees,
): string {
  const who: Record<Locale, string> = {
    en: 'Licensed guide Ergin Karakoyun',
    de: 'Lizenzierter Guide Ergin Karakoyun',
    zh: '持证导游 Ergin Karakoyun',
    tr: 'Lisanslı rehber Ergin Karakoyun',
    ru: "Лицензированный гид Эргин Каракоюн",
    fr: 'Guide agréé Ergin Karakoyun',
  };
  const parts = [who[loc]];
  if (!seasonal) parts.push(priceText(loc, price, guideFees));
  parts.push(content.duration, meeting);
  return parts.join(' · ');
}
