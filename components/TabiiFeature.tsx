'use client';

import { useEffect, useState } from 'react';
import { BUILDER_UI } from '@/data/builder';
import { UI, type Locale } from '@/data/tours';
import { ARIA } from '@/lib/aria';

// ============================================================
// TRT tabii feature: the official TRT tabii logo on top, the FEATURED
// heading, Ergin's real photo from the programme beside the intro
// text, and the behind-the-scenes photos as a thumbnail strip.
// The WATCH EPISODE 7 button links to the official tabii series page
// (found publicly 2026-12-06, no longer awaited from Ergin). Ergin
// had ruled a watch button out on 2026-11-30 (tabii is a paid
// platform); Hamed reversed that on 2026-12-06 and ordered the
// button added with this link.
// The logo is the OFFICIAL tabii wordmark (green star + white
// lettering, transparent background) — the old tabii-badge.jpg was a
// black-box JPG squeezed into a square, which is why it looked wrong.
// ============================================================
export const TABII_SERIES_URL =
  'https://www.tabii.com/detail/182973/ruya-gibi-istanbul';
// Ergin's photo from the programme (a still from Episode 7). Swap this
// path if he sends a different programme photo.
export const TABII_PROGRAM_PHOTO = '/img/tabii-scene-v2.jpg';
// Behind-the-scenes stills from Episode 7 (Büyükada).
const BTS = [1, 2, 3, 4, 5];

const INTRO: Record<Locale, { title: string; text: string }> = {
  en: {
    title: 'Ergin Karakoyun on Screen',
    text: 'Sharing the stories of Istanbul beyond the guided tours. With over 32 years of experience exploring Istanbul’s history and cultural heritage, Ergin Karakoyun also appeared in TRT tabii’s Like a Dream: Istanbul series. Watch his appearance in Episode 7, filmed in Büyükada, and discover another side of Istanbul through his eyes.',
  },
  de: {
    title: 'Ergin Karakoyun auf dem Bildschirm',
    text: 'Istanbuls Geschichten, auch abseits der geführten Touren: Mit über 32 Jahren Erfahrung in der Geschichte und im kulturellen Erbe der Stadt war Ergin Karakoyun auch in der TRT-tabii-Serie „Like a Dream: Istanbul“ zu sehen. Schauen Sie sich seinen Auftritt in Folge 7 an, gedreht auf Büyükada, und sehen Sie eine andere Seite Istanbuls mit seinen Augen.',
  },
  zh: {
    title: '荧屏上的 Ergin Karakoyun',
    text: 'Ergin Karakoyun 在伊斯坦布尔带团 32 多年，讲这座城市的历史和文化遗产。他还出演了 TRT tabii 的剧集《Like a Dream: Istanbul》。第 7 集拍于 Büyükada，看他在剧中的出场，换个角度看伊斯坦布尔。',
  },
  tr: {
    title: 'Ekranda Ergin Karakoyun',
    text: 'Ergin Karakoyun 32 yıldır İstanbul’u anlatıyor; işi sadece turlar değil. TRT tabii’nin Like a Dream: Istanbul dizisinin Büyükada’da çekilen 7. bölümünde de yer aldı. Bölümdeki sahnelerini izleyin; İstanbul’a bir de onun gözünden bakın.',
  },
  ru: {
   "text": "Истории Стамбула живут и за пределами экскурсий. Эргин Каракоюн, который больше 32 лет изучает историю и культурное наследие города, снялся в сериале TRT tabii «Like a Dream: Istanbul». Посмотрите 7-ю серию, снятую на Бююкаде, и увидите Стамбул его глазами, немного с другой стороны.",
   "title": "Эргин Каракоюн на экране"
  },
  "fr": {
   "text": "Partager les histoires d'Istanbul au-delà des visites guidées. Avec plus de 32 ans d'expérience à explorer l'histoire et le patrimoine culturel d'Istanbul, Ergin Karakoyun est aussi apparu dans la série Like a Dream: Istanbul de TRT tabii. Regardez son apparition dans l'épisode 7, filmé à Büyükada, et découvrez un autre visage d'Istanbul à travers ses yeux.",
   "title": "Ergin Karakoyun à l'écran"
  }
};

/* The internal "Tabii page": tapping the programme photo opens this
   in-page window with the episode story — restored from the old
   TabiiCard (removed in the 74d98e0 dedupe). Its "Watch on tabii"
   button was held back after Ergin's 2026-11-30 rejection and added
   on 2026-12-06 on Hamed's order, once the official series link was
   found publicly. */
const MODAL_TEXT: Record<Locale, string> = {
  en: "Ergin appears in Episode 7 (Büyükada) of TRT's tabii series 'Like a Dream: Istanbul'.",
  de: "Ergin ist in Folge 7 (Büyükada) der tabii-Serie 'Like a Dream: Istanbul' von TRT zu sehen.",
  zh: "Ergin 出演了 TRT 旗下 tabii 剧集《Like a Dream: Istanbul》第 7 集（大岛）。",
  tr: "Ergin, TRT'nin tabii dizisi 'Like a Dream: Istanbul'un 7. bölümünde (Büyükada) yer alıyor.",
  ru: "Эргин появляется в 7-й серии (Бююкада) сериала TRT tabii «Like a Dream: Istanbul».",
  "fr": "Ergin apparaît dans l'épisode 7 (Büyükada) de la série 'Like a Dream: Istanbul' de TRT tabii."
};

export default function TabiiFeature({ locale }: { locale: Locale }) {
  const u = BUILDER_UI[locale];
  const intro = INTRO[locale];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open ]);
  return (
    <div className="tf">
      <div className="tf-top">
        <img
          className="tf-logo"
          src="/img/tabii-logo.png"
          alt="TRT tabii"
          loading="lazy"
          width={2000}
          height={620}
        />
      </div>
      <h3 className="tf-heading">{u.trt_heading}</h3>
      <div className="tf-grid">
        <button
          type="button"
          className="tf-photo-btn"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label="Like a Dream: Istanbul: TRT tabii"
        >
          <img
            className="tf-photo"
            src={TABII_PROGRAM_PHOTO}
            alt="Ergin Karakoyun in Like a Dream: Istanbul: TRT tabii, Episode 7, Büyükada"
            loading="lazy"
            width={880}
            height={620}
          />
        </button>
        <div className="tf-text">
          <h4>{intro.title}</h4>
          <p>{intro.text}</p>
          <a
            className="tf-watch-btn"
            href={TABII_SERIES_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {u.trt_btn}
          </a>
        </div>
      </div>
      {open && (
        <div
          className="tabii-modal-backdrop"
          onClick={() => setOpen(false)}
          role="presentation"
        >
          <div
            className="tabii-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Like a Dream: Istanbul: TRT tabii"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="tabii-modal-x"
              onClick={() => setOpen(false)}
              aria-label={ARIA[locale].close}
            >
              ×
            </button>
            <img className="tabii-modal-img" src="/img/tabii-scene-v2.jpg" alt="Like a Dream: Istanbul, TRT tabii series scene with Ergin Karakoyun" />
            <div className="tabii-modal-body">
              <h3>Like a Dream: Istanbul</h3>
              <p>{MODAL_TEXT[locale]}</p>
              <a
                className="tabii-modal-btn"
                href={TABII_SERIES_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {u.trt_btn}
              </a>
            </div>
          </div>
        </div>
      )}
      <div className="tf-bts" role="group" aria-label={UI[locale].tabii_bts}>
        {BTS.map((n) => (
          <a
            key={n}
            href={`/img/tabii-bts-${n}-lg.jpg`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={`/img/tabii-bts-${n}.jpg`} alt={`Like a Dream: Istanbul behind the scenes photo ${n}`} loading="lazy" />
          </a>
        ))}
      </div>
    </div>
  );
}
