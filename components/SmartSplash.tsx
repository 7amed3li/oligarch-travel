'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/* Ergin's splash, final spec agreed 2026-11-30: "From Byzantium to
   Istanbul" — a gold line-art HAGIA SOPHIA in its Byzantine form (great
   dome, cascading semi-domes, exedra domes, NO minarets) stands at the
   centre; the four minarets then rise at its corners (the Ottoman
   transformation); the whole emblem splits down the middle, halves
   slide away, and from the revealed centre the tuğra emerges with the
   BYZIST wordmark centred beneath it. No cross anywhere. Total ≈3.25s;
   the 3.4s CSS failsafe in globals.css remains the hard backstop. */

const GOLD = '#C6A15B';

/* One minaret, drawn around centre-x cx: a stone plinth block, a
   pencil-thin shaft (~0.10 D wide), ONE şerefe balcony collar at
   about three-quarter height, a short upper shaft and a tall conical
   külah cap. The four differ per the accuracy brief: the western
   (Sinan) twins are tallest and most massive, the south-east (brick)
   is a touch shorter and slimmer, the north-east the most slender —
   all four tips end nearly level, just above the dome apex. */
function Minaret({ cx, tipY, capBaseY, serefY, shaftW }: { cx: number; tipY: number; capBaseY: number; serefY: number; shaftW: number }) {
  const pw = shaftW / 2 + 2;
  return (
    <g fill="none" stroke={GOLD} strokeLinecap="round">
      <path d={`M${cx - pw},158 L${cx - pw},140 L${cx + pw},140 L${cx + pw},158`} strokeWidth="3.4" />
      <path d={`M${cx},140 L${cx},${serefY}`} strokeWidth={shaftW} />
      <path d={`M${cx - 5.5},${serefY} L${cx + 5.5},${serefY}`} strokeWidth="3" />
      <path d={`M${cx - 3.5},${serefY} L${cx - 3.5},${serefY + 4} M${cx + 3.5},${serefY} L${cx + 3.5},${serefY + 4}`} strokeWidth="2" />
      <path d={`M${cx},${serefY} L${cx},${capBaseY}`} strokeWidth={Math.max(2.4, shaftW - 0.8)} />
      <path d={`M${cx - 4.5},${capBaseY} L${cx},${tipY} L${cx + 4.5},${capBaseY}`} strokeWidth="3.2" />
    </g>
  );
}

/* The full Hagia Sophia artwork, rendered twice — once clipped to
   the left half, once to the right — so the split runs exactly down
   the vertical centre line (x=120). Drawn to the accuracy brief
   (~/workspace/ergin-notes/hagia-sophia-splash-accuracy.md), dome
   diameter D = 80 units: the squat mass is 2.65 D long against a
   1.77 D dome apex; the dome cap is shallow (rise ~0.45 D) with NO
   drum — its foot carries the ribbed band of arched windows, the
   building's fingerprint. Semi-domes of the same diameter cascade
   E-W with crowns level with the dome's base ring, exedrae step down
   once more, buttress towers flank a two-tier windowed tympanum, and
   the four minarets stand at the block's outer corners (animated in
   via .ss-minarets, present in both clipped copies). Frame 1 has NO
   minarets and NO finial. */
function HagiaSophiaArt() {
  return (
    <>
      <g fill="none" stroke={GOLD} strokeLinecap="round">
        {/* the great dome — wide, shallow saucer (rise ~0.45 D) */}
        <path d="M80,54 C92,28 106,20 120,20 C134,20 148,28 160,54" strokeWidth="4.5" />
        {/* the ribbed window band at the dome's foot — no drum */}
        <path d="M77,54 L163,54" strokeWidth="4" />
        <path d="M83,54 L83,65 M89.2,54 L89.2,65 M95.4,54 L95.4,65 M101.6,54 L101.6,65 M107.8,54 L107.8,65 M114,54 L114,65 M120.2,54 L120.2,65 M126.4,54 L126.4,65 M132.6,54 L132.6,65 M138.8,54 L138.8,65 M145,54 L145,65 M151.2,54 L151.2,65 M157.4,54 L157.4,65" strokeWidth="2.2" />
        <path d="M79,65 L161,65" strokeWidth="3.5" />
        {/* tympanum wall + great arch + two tiers of windows */}
        <path d="M84,65 L84,124 M156,65 L156,124" strokeWidth="4" />
        <path d="M93,124 C93,86 105,73 120,73 C135,73 147,86 147,124" strokeWidth="3.5" />
        <path d="M105,110 L105,98 C105,94 111,94 111,98 L111,110 M117,110 L117,98 C117,94 123,94 123,98 L123,110 M129,110 L129,98 C129,94 135,94 135,98 L135,110" strokeWidth="2.2" />
        <path d="M99.5,122 L99.5,115 C99.5,112 104.5,112 104.5,115 L104.5,122 M111.5,122 L111.5,115 C111.5,112 116.5,112 116.5,115 L116.5,122 M123.5,122 L123.5,115 C123.5,112 128.5,112 128.5,115 L128.5,122 M135.5,122 L135.5,115 C135.5,112 140.5,112 140.5,115 L140.5,122" strokeWidth="2" />
        {/* buttress towers flanking the tympanum, stepped tops */}
        <path d="M62,158 L62,68 L80,68 L80,158" strokeWidth="4" />
        <path d="M160,158 L160,68 L178,68 L178,158" strokeWidth="4" />
        {/* great semi-domes (same diameter as the dome), crowns
            level with the dome's base ring, cascading E-W */}
        <path d="M72,60 C54,64 40,78 34,100" strokeWidth="4.5" />
        <path d="M168,60 C186,64 200,78 206,100" strokeWidth="4.5" />
        {/* exedra semi-domes — the third, lower step */}
        <path d="M34,100 C24,106 16,116 14,130" strokeWidth="4" />
        <path d="M206,100 C216,106 224,116 226,130" strokeWidth="4" />
        {/* aisle roofline steps + body outline + base */}
        <path d="M36,116 L62,116 M178,116 L204,116" strokeWidth="3" />
        <path d="M14,158 L14,130 M226,130 L226,158 M14,158 L226,158" strokeWidth="4" />
      </g>
      {/* buttress medallions */}
      <circle cx="71" cy="77" r="2" fill="none" stroke={GOLD} strokeWidth="1.8" />
      <circle cx="169" cy="77" r="2" fill="none" stroke={GOLD} strokeWidth="1.8" />
      {/* the four minarets at the block's outer corners — the front
          (southern) pair at the extremes, the rear pair slightly
          inset, rising behind the semi-domes (frame 2 onwards) */}
      <g className="ss-minarets">
        <Minaret cx={8} tipY={3} capBaseY={26} serefY={38} shaftW={4.2} />
        <Minaret cx={30} tipY={3} capBaseY={26} serefY={38} shaftW={4.2} />
        <Minaret cx={210} tipY={5} capBaseY={28} serefY={40} shaftW={3} />
        <Minaret cx={232} tipY={8} capBaseY={31} serefY={42} shaftW={3.6} />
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
      gsap.set('.ss-hs', { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.94, transformOrigin: '50% 50%' });
      gsap.set('.ss-hs-l', { x: 0, opacity: 1 });
      gsap.set('.ss-hs-r', { x: 0, opacity: 1 });
      gsap.set('.ss-minarets', { opacity: 0, y: 16 });
      gsap.set('.ss-seam', { opacity: 0 });
      gsap.set('.ss-reveal', { opacity: 0 });
      gsap.set('.ss-reveal-in', { opacity: 0, scale: 0.84, transformOrigin: '50% 50%' });

      const tl = gsap.timeline({ onComplete: finishSplash });
      tlRef.current = tl;

      // 1) Hagia Sophia in its Byzantine form — dome, semi-domes,
      //    exedrae, NO minarets (0 → ~0.7s)
      tl.to('.ss-hs', { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }, 0)
        // 2) The Ottoman transformation: the four minarets rise at
        //    the corners (~0.7 → 1.2s)
        .to('.ss-minarets', { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.7)
        // 3) The whole emblem splits down the middle (~1.55 → 2.2s)
        .to('.ss-seam', { opacity: 1, duration: 0.14, ease: 'power1.out' }, 1.45)
        .to('.ss-hs-l', { x: -100, opacity: 0, duration: 0.65, ease: 'power2.inOut' }, 1.55)
        .to('.ss-hs-r', { x: 100, opacity: 0, duration: 0.65, ease: 'power2.inOut' }, 1.55)
        .to('.ss-seam', { opacity: 0, duration: 0.35, ease: 'power1.out' }, 1.85)
        // 4) From the revealed centre: the tuğra + centred wordmark
        //    (~1.95 → 2.45s), held until ~2.9s
        .to('.ss-reveal', { opacity: 1, duration: 0.1 }, 1.95)
        .to('.ss-reveal-in', { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, 1.95)
        // Fade the whole splash out (≈3.25s total)
        .to(root, { opacity: 0, duration: 0.35, ease: 'power1.out' }, 2.9);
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
        <svg className="ss-hs" viewBox="0 0 240 166" aria-hidden="true">
          <defs>
            <clipPath id="ssClipL">
              <rect x="0" y="0" width="120" height="166" />
            </clipPath>
            <clipPath id="ssClipR">
              <rect x="120" y="0" width="120" height="166" />
            </clipPath>
          </defs>
          <g className="ss-hs-l">
            <g clipPath="url(#ssClipL)">
              <HagiaSophiaArt />
            </g>
          </g>
          <g className="ss-hs-r">
            <g clipPath="url(#ssClipR)">
              <HagiaSophiaArt />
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
