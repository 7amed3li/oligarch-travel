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
      {/* beyze — one bold oval loop + one inner loop (kept simple so
          the silhouette reads at phone size) */}
      <path
        d="M62 124 C34 122 20 96 26 70 C32 44 56 30 80 36 C102 42 112 66 106 92 C100 114 88 125 62 124 Z"
        strokeWidth="9"
      />
      <path
        d="M64 108 C48 106 38 90 42 72 C46 55 62 46 78 50 C92 54 98 68 94 86 C90 100 82 109 64 108 Z"
        strokeWidth="6"
      />
      {/* three tuğ standards — tall and bold, with solid pennants */}
      <g strokeWidth="9">
        <path d="M104 118 L104 26" />
        <path d="M128 120 L128 14" />
        <path d="M152 118 L152 26" />
      </g>
      <g fill={GOLD} stroke="none">
        <path d="M104 26 L82 33 L104 42 Z" />
        <path d="M128 14 L106 21 L128 30 Z" />
        <path d="M152 26 L130 33 L152 42 Z" />
      </g>
      {/* hançer — one bold inner sweep to the right */}
      <path d="M112 92 C136 80 162 80 184 92" strokeWidth="7" />
      {/* sere — the long base sweep curling up at the right */}
      <path
        d="M16 130 C70 146 148 144 180 118 C194 106 192 84 176 86 C164 88 163 104 174 107"
        strokeWidth="9"
      />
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

      // 1) The cross appears at the centre and stands (0 → ~1.0s)
      tl.to('.ss-cross', { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }, 0)
        // 2) It splits down the middle — halves slide away and fade (~1.05 → 1.75s)
        .to('.ss-seam', { opacity: 1, duration: 0.16, ease: 'power1.out' }, 0.95)
        .to('.ss-cross-l', { x: -88, opacity: 0, duration: 0.7, ease: 'power2.inOut' }, 1.05)
        .to('.ss-cross-r', { x: 88, opacity: 0, duration: 0.7, ease: 'power2.inOut' }, 1.05)
        .to('.ss-seam', { opacity: 0, duration: 0.4, ease: 'power1.out' }, 1.35)
        // 3) From the revealed centre: the tuğra + centred wordmark
        //    (~1.35 → 1.9s), then HELD on screen until ~2.85s so a
        //    first-time viewer can actually read the emblem
        .to('.ss-reveal', { opacity: 1, duration: 0.1 }, 1.35)
        .to('.ss-reveal-in', { opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out' }, 1.35)
        // Fade the whole splash out (≈3.25s total; the 3.4s CSS
        // failsafe and the 3.6s JS safety timer still bound it)
        .to(root, { opacity: 0, duration: 0.38, ease: 'power1.out' }, 2.85);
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
