'use client';

import { useEffect, useState } from 'react';
import { ARIA } from '@/lib/aria';
import type { Locale } from '@/data/tours';

// Slim utility strip at the very top of every page (Ergin's standing
// habit on his sites, 2026-11-30): Istanbul date, the Istanbul time
// ticking with seconds, and the current Istanbul temperature in °C/°F
// from Open-Meteo (no API key). Always Europe/Istanbul and always the
// English format, on every locale. If the weather fetch fails, the
// temperature segment simply never appears — never a broken value.
const TZ = 'Europe/Istanbul';
const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=41.0082&longitude=28.9784&current=temperature_2m';

function fmtDate(d: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

function fmtTime(d: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(d);
}

export default function TopStrip({ locale }: { locale: Locale }) {
  const [now, setNow] = useState<Date | null>(null);
  const [tempC, setTempC] = useState<number | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let dead = false;
    const load = () => {
      fetch(WEATHER_URL)
        .then((r) => r.json())
        .then((j) => {
          if (
            !dead &&
            j &&
            j.current &&
            typeof j.current.temperature_2m === 'number'
          ) {
            setTempC(j.current.temperature_2m);
          }
        })
        .catch(() => {});
    };
    load();
    const t = setInterval(load, 30 * 60 * 1000);
    return () => {
      dead = true;
      clearInterval(t);
    };
  }, []);

  return (
    <div className="topstrip" aria-label={ARIA[locale].topStrip}>
      <span className="ts-item">Istanbul{now ? `, ${fmtDate(now)}` : ''}</span>
      {now && (
        <>
          <span className="ts-sep" aria-hidden="true">
            ·
          </span>
          <span className="ts-item ts-time">{fmtTime(now)}</span>
        </>
      )}
      {tempC !== null && (
        <>
          <span className="ts-sep" aria-hidden="true">
            ·
          </span>
          <span className="ts-item">
            {Math.round(tempC)}°C / {Math.round((tempC * 9) / 5 + 32)}°F
          </span>
        </>
      )}
    </div>
  );
}
