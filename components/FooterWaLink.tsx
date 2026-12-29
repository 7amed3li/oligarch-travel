'use client';
import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import type { Locale } from '@/data/tours';
import { waUrlForPath } from '@/lib/whatsapp';

// Footer WhatsApp links name the exact tour on tour pages. The segment
// used to come from headers() in the locale layout, which forced every
// public page dynamic; usePathname() gives the same segment on the
// client (and stays correct after client-side navigation, where the
// shared layout is not re-rendered).
export default function FooterWaLink({
  locale,
  className,
  children,
}: {
  locale: Locale;
  className?: string;
  children: ReactNode;
}) {
  const pathname = usePathname() || '';
  return (
    <a
      className={className}
      href={waUrlForPath(locale, pathname)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
