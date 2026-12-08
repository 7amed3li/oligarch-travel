'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function HeroVideo({
  poster,
  webmSrc,
  mp4Src,
  alt,
}: {
  poster: string;
  webmSrc: string;
  mp4Src: string;
  alt: string;
}) {
  const [mountVideo, setMountVideo] = useState(false);
  const [ready, setReady] = useState(false);

  // Wave 11 (theme 11, Core Web Vitals): the video mounts on hydration,
  // as before — a first attempt this wave deferred it until after load,
  // and the local Lighthouse run showed that made mobile LCP WORSE
  // (5.1s to 7.1s): the video's late first frame became the LCP element
  // instead of the poster. What DID change for the better: the <video>
  // no longer carries a poster attribute. The <img> poster behind it
  // already shows the same frame, so the attribute only forced a second
  // download of the raw file and made the video an LCP candidate through
  // its own poster. All earlier guards stay: reduced motion, Save-Data
  // and slow-2g/2g never mount the video.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reduceMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const conn = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    if (conn?.saveData) return;
    if (conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g') return;

    setMountVideo(true);
  }, []);

  return (
    <>
      {/* Wave 11: the poster is the LCP element, so it renders through
          next/image with priority + sizes: right-sized AVIF/WebP per
          viewport, preloaded in the head. The manual preload link in
          HomePage was removed with this change — keeping it would make
          the browser download both the raw file and the optimized one.
          Fill matches the existing .hero-media img.poster absolute-fill
          CSS; nothing visible changes. */}
      <Image
        className="poster"
        src={poster}
        alt={alt}
        fill
        priority
        sizes="100vw"
      />
      {mountVideo ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className={ready ? 'hero-vid is-ready' : 'hero-vid'}
          onCanPlay={() => setReady(true)}
        >
          <source src={webmSrc} type="video/webm" />
          <source src={mp4Src} type="video/mp4" />
        </video>
      ) : null}
    </>
  );
}
