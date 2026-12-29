'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { LOCALES, type Locale } from '@/data/tours';

// Keeps <html lang> correct after client-side navigation (the inline
// script in the root layout sets it before first paint on a full load).
// Reading headers() in the root layout for this forced every public
// page to render dynamically, so the locale now comes from the URL
// on the client and the pages can be prerendered with weekly ISR.
export default function HtmlLang() {
  const pathname = usePathname() || '';
  useEffect(() => {
    const seg = pathname.split('/')[1] || '';
    document.documentElement.lang = (LOCALES as readonly string[]).includes(seg)
      ? (seg as Locale)
      : 'en';
  }, [pathname]);
  return null;
}
