import type { Locale } from '@/data/tours';

// Guest country dial codes, shared by the builder and the booking page
// (default +90). Names render in the page language through
// Intl.DisplayNames; the English name stays for search matching.
export interface DialCode {
  name: string;
  dial: string;
  iso: string;
}

export const DIAL_CODES: DialCode[] = [
  { name: 'Turkey', dial: '+90', iso: 'TR' }, { name: 'Germany', dial: '+49', iso: 'DE' },
  { name: 'United Kingdom', dial: '+44', iso: 'GB' }, { name: 'United States', dial: '+1', iso: 'US' },
  { name: 'China', dial: '+86', iso: 'CN' }, { name: 'France', dial: '+33', iso: 'FR' },
  { name: 'Spain', dial: '+34', iso: 'ES' }, { name: 'Italy', dial: '+39', iso: 'IT' },
  { name: 'Netherlands', dial: '+31', iso: 'NL' }, { name: 'Russia', dial: '+7', iso: 'RU' },
  { name: 'Greece', dial: '+30', iso: 'GR' }, { name: 'Austria', dial: '+43', iso: 'AT' },
  { name: 'Switzerland', dial: '+41', iso: 'CH' }, { name: 'Belgium', dial: '+32', iso: 'BE' },
  { name: 'Poland', dial: '+48', iso: 'PL' }, { name: 'Romania', dial: '+40', iso: 'RO' },
  { name: 'Bulgaria', dial: '+359', iso: 'BG' }, { name: 'Ukraine', dial: '+380', iso: 'UA' },
  { name: 'Czechia', dial: '+420', iso: 'CZ' }, { name: 'Hungary', dial: '+36', iso: 'HU' },
  { name: 'Portugal', dial: '+351', iso: 'PT' }, { name: 'Ireland', dial: '+353', iso: 'IE' },
  { name: 'Denmark', dial: '+45', iso: 'DK' }, { name: 'Sweden', dial: '+46', iso: 'SE' },
  { name: 'Norway', dial: '+47', iso: 'NO' }, { name: 'Finland', dial: '+358', iso: 'FI' },
  { name: 'Canada', dial: '+1', iso: 'CA' }, { name: 'Mexico', dial: '+52', iso: 'MX' },
  { name: 'Brazil', dial: '+55', iso: 'BR' }, { name: 'Argentina', dial: '+54', iso: 'AR' },
  { name: 'Chile', dial: '+56', iso: 'CL' }, { name: 'Colombia', dial: '+57', iso: 'CO' },
  { name: 'Australia', dial: '+61', iso: 'AU' }, { name: 'New Zealand', dial: '+64', iso: 'NZ' },
  { name: 'Japan', dial: '+81', iso: 'JP' }, { name: 'South Korea', dial: '+82', iso: 'KR' },
  { name: 'India', dial: '+91', iso: 'IN' }, { name: 'Pakistan', dial: '+92', iso: 'PK' },
  { name: 'Indonesia', dial: '+62', iso: 'ID' }, { name: 'Malaysia', dial: '+60', iso: 'MY' },
  { name: 'Singapore', dial: '+65', iso: 'SG' }, { name: 'Thailand', dial: '+66', iso: 'TH' },
  { name: 'Vietnam', dial: '+84', iso: 'VN' }, { name: 'Philippines', dial: '+63', iso: 'PH' },
  { name: 'Israel', dial: '+972', iso: 'IL' }, { name: 'UAE', dial: '+971', iso: 'AE' },
  { name: 'Saudi Arabia', dial: '+966', iso: 'SA' }, { name: 'Qatar', dial: '+974', iso: 'QA' },
  { name: 'Kuwait', dial: '+965', iso: 'KW' }, { name: 'Bahrain', dial: '+973', iso: 'BH' },
  { name: 'Oman', dial: '+968', iso: 'OM' }, { name: 'Jordan', dial: '+962', iso: 'JO' },
  { name: 'Lebanon', dial: '+961', iso: 'LB' }, { name: 'Iraq', dial: '+964', iso: 'IQ' },
  { name: 'Egypt', dial: '+20', iso: 'EG' }, { name: 'Morocco', dial: '+212', iso: 'MA' },
  { name: 'Algeria', dial: '+213', iso: 'DZ' }, { name: 'Tunisia', dial: '+216', iso: 'TN' },
  { name: 'Libya', dial: '+218', iso: 'LY' }, { name: 'South Africa', dial: '+27', iso: 'ZA' },
  { name: 'Azerbaijan', dial: '+994', iso: 'AZ' }, { name: 'Georgia', dial: '+995', iso: 'GE' },
  { name: 'Kazakhstan', dial: '+7', iso: 'KZ' }, { name: 'Uzbekistan', dial: '+998', iso: 'UZ' },
  { name: 'Iran', dial: '+98', iso: 'IR' },
];

const displayNamesCache = new Map<string, Intl.DisplayNames | null>();

export function countryName(c: DialCode, locale: Locale): string {
  if (locale === 'en') return c.name;
  let dn = displayNamesCache.get(locale);
  if (dn === undefined) {
    try {
      dn = new Intl.DisplayNames([locale], { type: 'region' });
    } catch {
      dn = null;
    }
    displayNamesCache.set(locale, dn);
  }
  try {
    return dn?.of(c.iso) || c.name;
  } catch {
    return c.name;
  }
}
