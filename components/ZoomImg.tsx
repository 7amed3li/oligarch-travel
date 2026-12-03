'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/data/tours';

const CLOSE_LABEL: Record<Locale, string> = {
  en: 'Close',
  de: 'Schließen',
  zh: '关闭',
  tr: 'Kapat',
  ru: 'Закрыть',
  fr: 'Fermer',
};

interface ZoomImgProps {
  src: string;
  alt: string;
  locale: Locale;
  className?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Content image that shows at its natural aspect ratio and opens in a
 * full-screen lightbox on click (same overlay pattern and classes as
 * the tour hero gallery: .td-lightbox / .td-lb-*). Backdrop click,
 * the × button and Escape close it; body scroll is locked while open.
 */
export default function ZoomImg({ src, alt, locale, className, loading }: ZoomImgProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [ open ]);

  return (
    <>
      <img
        className={className}
        src={src}
        alt={alt}
        loading={loading}
        onClick={() => setOpen(true)}
      />
      {open ? (
        <div
          className="td-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
        >
          <div className="td-lb-stage" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="td-lb-close"
              onClick={() => setOpen(false)}
              aria-label={CLOSE_LABEL[locale] ?? CLOSE_LABEL.en}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <img src={src} alt={alt} className="td-lb-img" />
          </div>
        </div>
      ) : null}
    </>
  );
}
