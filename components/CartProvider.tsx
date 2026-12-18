'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  setDisplayCurrency,
  EMPTY_PLAN,
  type BuilderPlan,
  type CartItem,
  type DispCur,
} from '@/lib/cart';
import { isRouteTour } from '@/lib/routePricing';

// Booking meta chosen FIRST, before any tour is added (Ergin, 2026-11-20):
// the guest sets the tour date and the number of people at the top, then
// adds tours like dishes from a menu; ticket prices auto-calculate from
// the people count.
export interface BookingMeta {
  date: string; // yyyy-mm-dd or ''
  people: number;
  lang: string; // guide language the guest picks: 'en' | 'de' | 'zh' (Ergin, 2026-11-20)
}

interface CartCtx {
  items: CartItem[];
  count: number;
  meta: BookingMeta;
  setMeta: (patch: Partial<BookingMeta>) => void;
  plan: BuilderPlan;
  setPlan: (patch: Partial<BuilderPlan>) => void;
  clearPlan: () => void;
  currency: DispCur;
  setCurrency: (c: DispCur) => void;
  add: (tourId: string, date: string, people: number, opts?: { ticket?: boolean; skip?: boolean; tier?: 'standard' | 'luxury'; foodPkg?: boolean }) => void;
  remove: (idx: number) => void;
  update: (idx: number, patch: Partial<CartItem>) => void;
  clear: () => void;
}
const Ctx = createContext<CartCtx>({
  items: [],
  count: 0,
  meta: { date: '', people: 2, lang: 'en' },
  setMeta: () => {},
  plan: EMPTY_PLAN,
  setPlan: () => {},
  clearPlan: () => {},
  currency: 'EUR',
  setCurrency: () => {},
  add: () => {},
  remove: () => {},
  update: () => {},
  clear: () => {},
});
export const useCart = () => useContext(Ctx);

const KEY = 'oligarch_cart_v2';
const META_KEY = 'oligarch_meta_v1';
const PLAN_KEY = 'oligarch_plan_v1';
const CUR_KEY = 'oligarch_cur_v1';
const DISP_CURS_LIST: DispCur[] = ['EUR', 'USD', 'TRY', 'CNY'];

export default function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [plan, setPlanState] = useState<BuilderPlan>(EMPTY_PLAN);
  const [meta, setMetaState] = useState<BookingMeta>({ date: '', people: 2, lang: 'en' });
  const [currency, setCurrencyState] = useState<DispCur>('EUR');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // The food tour is a builder plan block, never a fixed-cart
        // item. Sightseeing route pages also left the fixed cart on
        // 2026-12-18: drop stale entries so a retired set-tour price
        // can never reappear in totals or a booking message.
        if (Array.isArray(parsed)) {
          setItems(
            parsed.filter(
              (it) => it && it.tourId !== 'food-tour' && !isRouteTour(it.tourId),
            ),
          );
        }
      }
      const savedCur = localStorage.getItem(CUR_KEY) as DispCur | null;
      if (savedCur && DISP_CURS_LIST.includes(savedCur)) {
        setCurrencyState(savedCur);
        setDisplayCurrency(savedCur);
      }
      const m = localStorage.getItem(META_KEY);
      if (m) {
        const parsed = JSON.parse(m);
        if (parsed && typeof parsed.people === 'number') {
          setMetaState({
            date: parsed.date || '',
            people: Math.min(46, Math.max(1, parsed.people)),
            lang: ['en', 'de', 'zh', 'tr', 'ru', 'fr'].includes(parsed.lang) ? parsed.lang : 'en',
          });
        }
      }
      const p = localStorage.getItem(PLAN_KEY);
      if (p) {
        const parsed = JSON.parse(p);
        if (parsed && Array.isArray(parsed.sel)) {
          setPlanState({
            duration: parsed.duration === 6 ? 6 : 3,
            startTime: typeof parsed.startTime === 'string' ? parsed.startTime : EMPTY_PLAN.startTime,
            lang: typeof parsed.lang === 'string' ? parsed.lang : '',
            // One Bosphorus product (2026-12-11): a stored luxury
            // yacht selection becomes the bosphorus card, vip tier.
            sel: parsed.sel
              .filter((s: any) => s && typeof s.id === 'string')
              .map((s: any) =>
                s.id === 'bosphorus-vip'
                  ? { id: 'bosphorus', tier: 'vip' as const }
                  : s,
              )
              .filter(
                (s: any, i: number, arr: any[]) =>
                  arr.findIndex((x) => x.id === s.id) === i,
              ),
            extras:
              parsed.extras && typeof parsed.extras === 'object' ? parsed.extras : {},
            hotelName: typeof parsed.hotelName === 'string' ? parsed.hotelName : '',
            hotelAddr: typeof parsed.hotelAddr === 'string' ? parsed.hotelAddr : '',
            hotelLat: typeof parsed.hotelLat === 'number' ? parsed.hotelLat : null,
            hotelLng: typeof parsed.hotelLng === 'number' ? parsed.hotelLng : null,
            foodPkg: !!parsed.foodPkg,
            // Ergin screenshot 2026-12-11: guide-only must never
            // come back pre-selected. Every visit starts in
            // build-my-day mode; agency mode is a manual choice.
            guideOnly: false,
          });
        }
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem(KEY, JSON.stringify(items));
      } catch {}
    }
  }, [items, loaded]);

  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem(META_KEY, JSON.stringify(meta));
      } catch {}
    }
  }, [meta, loaded]);

  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem(PLAN_KEY, JSON.stringify(plan));
      } catch {}
    }
  }, [plan, loaded]);

  const setPlan = (patch: Partial<BuilderPlan>) =>
    setPlanState((prev) => ({ ...prev, ...patch }));
  const clearPlan = () => setPlanState(EMPTY_PLAN);

  const setMeta = (patch: Partial<BookingMeta>) =>
    setMetaState((prev) => ({
      date: patch.date !== undefined ? patch.date : prev.date,
      people:
        patch.people !== undefined
          ? Math.min(46, Math.max(1, patch.people || prev.people))
          : prev.people,
      lang: patch.lang !== undefined ? patch.lang : prev.lang,
    }));

  const add = (tourId: string, date: string, people: number, opts?: { ticket?: boolean; skip?: boolean; tier?: 'standard' | 'luxury'; foodPkg?: boolean }) => {
    if (tourId === 'food-tour' || isRouteTour(tourId)) return;
    setItems((prev) => [
      ...prev,
      { tourId, date, people, ticket: opts?.ticket, skip: opts?.skip, tier: opts?.tier, foodPkg: opts?.foodPkg },
    ]);
  };
  const remove = (idx: number) => setItems((prev) => prev.filter((_, i) => i !== idx));
  const update = (idx: number, patch: Partial<CartItem>) =>
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, ...patch } : it)));
  const clear = () => setItems([]);

  const setCurrency = (c: DispCur) => {
    setCurrencyState(c);
    setDisplayCurrency(c);
    try {
      localStorage.setItem(CUR_KEY, c);
      document.cookie = `oligarch_cur=${c}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {}
  };

  // One basket, one count (Ergin, 2026-12-05): the fixed-tour items
  // plus the builder day plan, which counts as one basket entry once
  // it holds any place.
  const count = items.length + (plan.sel.length > 0 || plan.guideOnly ? 1 : 0);

  return (
    <Ctx.Provider value={{ items, count, meta, setMeta, plan, setPlan, clearPlan, currency, setCurrency, add, remove, update, clear }}>
      {children}
    </Ctx.Provider>
  );
}
