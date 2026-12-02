'use client';

import { useEffect, useState } from 'react';
import { BUILDER_UI } from '@/data/builder';
import { UI, type Locale } from '@/data/tours';

// ============================================================
// TRT tabii feature: the official TRT tabii logo on top, the FEATURED
// heading, Ergin's real photo from the programme beside the intro
// text, and the behind-the-scenes photos as a thumbnail strip.
// NO episode link or watch button: Ergin ruled this out on
// 2026-11-30 — tabii is a paid platform and putting the episode
// there would cause trouble; the section stays as a credit only.
// The logo is the OFFICIAL tabii wordmark (green star + white
// lettering, transparent background) — the old tabii-badge.jpg was a
// black-box JPG squeezed into a square, which is why it looked wrong.
// ============================================================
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
    text: 'Die Geschichten Istanbuls jenseits der geführten Touren. Mit über 32 Jahren Erfahrung in der Geschichte und dem kulturellen Erbe Istanbuls war Ergin Karakoyun auch in der TRT-tabii-Serie „Like a Dream: Istanbul“ zu sehen. Sehen Sie seinen Auftritt in Folge 7, gedreht auf Büyükada, und entdecken Sie eine andere Seite Istanbuls durch seine Augen.',
  },
  zh: {
    title: '荧屏上的 Ergin Karakoyun',
    text: '分享导览之外的伊斯坦布尔故事。Ergin Karakoyun 拥有 32 多年探索伊斯坦布尔历史与文化遗产的经验，他还出演了 TRT tabii 的剧集《Like a Dream: Istanbul》。观看他在第 7 集中的亮相——该集拍摄于 Büyükada——通过他的眼睛发现伊斯坦布尔的另一面。',
  },
  tr: {
    title: 'Ekranda Ergin Karakoyun',
    text: 'İstanbul’un hikâyelerini rehberli turların ötesinde paylaşıyor. İstanbul’un tarihini ve kültürel mirasını keşfetmede 32 yılı aşkın deneyime sahip Ergin Karakoyun, TRT tabii’nin Like a Dream: Istanbul dizisinde de yer aldı. Büyükada’da çekilen 7. bölümdeki görünümünü izleyin ve İstanbul’un bir başka yüzünü onun gözlerinden keşfedin.',
  },
  ru: {
   "text": "Истории Стамбула — не только на экскурсиях. Обладая более чем 32-летним опытом изучения истории и культурного наследия Стамбула, Эргин Каракоюн также снялся в сериале TRT tabii «Like a Dream: Istanbul». Посмотрите его появление в 7-й серии, снятой на Бююкаде, и откройте для себя другую сторону Стамбула его глазами.",
   "title": "Эргин Каракоюн на экране"
  },
};

/* The internal "Tabii page": tapping the programme photo opens this
   in-page window with the episode story — restored from the old
   TabiiCard (removed in the 74d98e0 dedupe), WITHOUT its external
   "Watch on tabii" button, which Ergin rejected (paid platform). */
const MODAL_TEXT: Record<Locale, string> = {
  en: "Ergin appears in Episode 7 (Büyükada) of TRT's tabii series 'Like a Dream: Istanbul'.",
  de: "Ergin ist in Folge 7 (Büyükada) der tabii-Serie 'Like a Dream: Istanbul' von TRT zu sehen.",
  zh: "Ergin 出演了 TRT 旗下 tabii 剧集《Like a Dream: Istanbul》第 7 集（大岛）。",
  tr: "Ergin, TRT'nin tabii dizisi 'Like a Dream: Istanbul'un 7. bölümünde (Büyükada) yer alıyor.",
  ru: "Эргин появляется в 7-й серии (Бююкада) сериала TRT tabii «Like a Dream: Istanbul».",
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
          aria-label="Like a Dream: Istanbul — TRT tabii"
        >
          <img
            className="tf-photo"
            src={TABII_PROGRAM_PHOTO}
            alt="Ergin Karakoyun in Like a Dream: Istanbul — TRT tabii, Episode 7, Büyükada"
            loading="lazy"
            width={880}
            height={620}
          />
        </button>
        <div className="tf-text">
          <h4>{intro.title}</h4>
          <p>{intro.text}</p>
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
            aria-label="Like a Dream: Istanbul — TRT tabii"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="tabii-modal-x"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              ×
            </button>
            <img className="tabii-modal-img" src="/img/tabii-scene-v2.jpg" alt="" />
            <div className="tabii-modal-body">
              <h3>Like a Dream: Istanbul</h3>
              <p>{MODAL_TEXT[locale]}</p>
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
            <img src={`/img/tabii-bts-${n}.jpg`} alt="" loading="lazy" />
          </a>
        ))}
      </div>
    </div>
  );
}
