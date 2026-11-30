'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/* Ergin's splash concept (2026-11-30): "From Byzantium to Istanbul" —
   a gold Byzantine cross with a Chi-Rho medallion stands at the centre,
   splits down the middle (halves slide away to the sides), and from the
   revealed centre an Ottoman tuğra-style emblem emerges with the BYZIST
   wordmark centred beneath it. Total ≈3s; the 3.4s CSS failsafe in
   globals.css remains the hard backstop. */

const GOLD = '#C6A15B';
const NAVY = '#0E192E';

/* The full cross artwork, rendered twice — once clipped to the left
   half, once to the right — so the split runs exactly down the
   vertical centre line (x=100), medallion and Chi-Rho included. */
function CrossArt() {
  return (
    <>
      <g fill={GOLD}>
        <rect x="91" y="24" width="18" height="192" />
        <rect x="48" y="83" width="104" height="18" />
        <polygon points="85,24 115,24 109,46 91,46" />
        <polygon points="91,194 109,194 115,216 85,216" />
        <polygon points="48,76 66,83 66,101 48,108" />
        <polygon points="152,76 134,83 134,101 152,108" />
      </g>
      <g fill={NAVY}>
        <circle cx="100" cy="33" r="4.6" />
        <circle cx="100" cy="207" r="4.6" />
        <circle cx="57" cy="92" r="4.6" />
        <circle cx="143" cy="92" r="4.6" />
      </g>
      <circle cx="100" cy="92" r="28" fill={NAVY} stroke={GOLD} strokeWidth="3.5" />
      <circle cx="100" cy="92" r="22" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.65" />
      <g stroke={GOLD} strokeWidth="3.4" strokeLinecap="round" fill="none">
        <path d="M89 81 L111 103" />
        <path d="M111 81 L89 103" />
        <path d="M100 77 L100 107" />
        <path d="M100 77 C 110 77 110 90 100 90" />
      </g>
    </>
  );
}

/* Decorative tuğra-style emblem drawn with paths — an original
   calligraphic composition (beyze loop, three tuğ standards with
   flags, sweeping kavis tail), not a copy of any sultan's tuğra. */
function TugraArt() {
  return (
    <g fill="none" stroke={GOLD} strokeLinecap="round">
      {/* beyze — the oval loop, left */}
      <path
        d="M58 118 C34 116 28 84 44 68 C58 55 76 62 76 84 C76 104 74 120 58 118 Z"
        strokeWidth="5"
      />
      <path
        d="M58 106 C46 104 43 86 51 76 C59 67 68 72 68 86 C68 98 66 107 58 106 Z"
        strokeWidth="2.6"
        opacity="0.8"
      />
      {/* three tuğ standards with waving flags */}
      <g strokeWidth="5">
        <path d="M98 122 L98 30" />
        <path d="M118 124 L118 20" />
        <path d="M138 122 L138 30" />
      </g>
      <g strokeWidth="3.4">
        <path d="M98 30 C106 24 114 24 121 29" />
        <path d="M118 20 C126 14 134 14 141 19" />
        <path d="M138 30 C146 24 154 24 161 29" />
      </g>
      {/* inner strokes */}
      <g strokeWidth="3" opacity="0.85">
        <path d="M124 96 C138 88 152 88 163 94" />
        <path d="M120 109 C136 101 152 101 165 107" />
      </g>
      {/* sere — the long base sweep curling up at the right */}
      <path
        d="M30 128 C80 141 148 139 182 114 C195 104 192 86 179 88 C168 90 168 104 177 106"
        strokeWidth="5"
      />
      <circle cx="86" cy="58" r="2.6" fill={GOLD} stroke="none" />
      <circle cx="86" cy="72" r="2.6" fill={GOLD} stroke="none" />
    </g>
  );
}

export default function SmartSplash() {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const finishSplash = useCallback(() => {
    document.documentElement.classList.add('splash-done');
    setVisible(false);
  }, []);

  const skip = useCallback(() => {
    if (rootRef.current) rootRef.current.style.pointerEvents = 'none';
    finishSplash();
  }, [finishSplash]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (document.documentElement.classList.contains('splash-done')) {
      setVisible(false);
      return;
    }

    const root = rootRef.current;
    if (!root) return;
    root.style.pointerEvents = 'auto';

    const ctx = gsap.context(() => {
      gsap.set('.ss-cross', { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.9, transformOrigin: '50% 50%' });
      gsap.set('.ss-cross-l', { x: 0, opacity: 1 });
      gsap.set('.ss-cross-r', { x: 0, opacity: 1 });
      gsap.set('.ss-seam', { opacity: 0 });
      gsap.set('.ss-reveal', { opacity: 0 });
      gsap.set('.ss-reveal-in', { opacity: 0, scale: 0.84, transformOrigin: '50% 50%' });

      const tl = gsap.timeline({ onComplete: finishSplash });
      tlRef.current = tl;

      // 1) The cross appears at the centre and stands (0 → ~1.15s)
      tl.to('.ss-cross', { opacity: 1, scale: 1, duration: 0.55, ease: 'power2.out' }, 0)
        // 2) It splits down the middle — halves slide away and fade (~1.18 → 1.9s)
        .to('.ss-seam', { opacity: 1, duration: 0.16, ease: 'power1.out' }, 1.08)
        .to('.ss-cross-l', { x: -88, opacity: 0, duration: 0.72, ease: 'power2.inOut' }, 1.18)
        .to('.ss-cross-r', { x: 88, opacity: 0, duration: 0.72, ease: 'power2.inOut' }, 1.18)
        .to('.ss-seam', { opacity: 0, duration: 0.4, ease: 'power1.out' }, 1.5)
        // 3) From the revealed centre: the tuğra + centred wordmark (~1.5 → 2.6s)
        .to('.ss-reveal', { opacity: 1, duration: 0.1 }, 1.5)
        .to('.ss-reveal-in', { opacity: 1, scale: 1, duration: 0.62, ease: 'power3.out' }, 1.5)
        // Fade the whole splash out (≈3.0s total)
        .to(root, { opacity: 0, duration: 0.38, ease: 'power1.out' }, 2.62);
    }, root);

    const safetyTimer = setTimeout(finishSplash, 3600);

    return () => {
      clearTimeout(safetyTimer);
      tlRef.current?.kill();
      tlRef.current = null;
      ctx.revert();
    };
  }, [finishSplash]);

  if (!visible) return null;

  return (
    <div ref={rootRef} className="ss-root" role="presentation" aria-hidden="true" onClick={skip}>
      <div className="ss-stage">
        <div className="ss-seam" />
        <svg className="ss-cross" viewBox="0 0 200 240" aria-hidden="true">
          <defs>
            <clipPath id="ssClipL">
              <rect x="0" y="0" width="100" height="240" />
            </clipPath>
            <clipPath id="ssClipR">
              <rect x="100" y="0" width="100" height="240" />
            </clipPath>
          </defs>
          <g className="ss-cross-l">
            <g clipPath="url(#ssClipL)">
              <CrossArt />
            </g>
          </g>
          <g className="ss-cross-r">
            <g clipPath="url(#ssClipR)">
              <CrossArt />
            </g>
          </g>
        </svg>
        <div className="ss-reveal">
          <div className="ss-reveal-in">
            <svg className="ss-tugra" viewBox="0 0 200 150" aria-hidden="true">
              <TugraArt />
            </svg>
            <div className="ss-word">BYZIST</div>
            <div className="ss-sub">ISTANBUL EXPERIENCES</div>
          </div>
        </div>
      </div>
    </div>
  );
}
