'use client';

import { Fragment, useMemo, useRef, useState, useEffect, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import type { Locale } from '@/data/tours';
import {
  ATTRACTIONS,
  BUILDER_UI,
  FOOD_PACKAGE_EUR,
  GUIDE_FEES,
  START_POINT,
  TOUR_EXTRAS,
  extraApplies,
  YACHT_DEPARTURE,
  attractionById,
  builderTotals,
  type TicketKind,
} from '@/data/builder';
import {
  cartTotals,
  convertTo,
  fmtComponentsDisp,
  fmtMoney,
  lineComponents,
  type PlanSel,
} from '@/lib/cart';
import type { PriceConfig, TourPrice } from '@/lib/prices';
import { fmtDistance, planRemainingMinutes } from '@/lib/route';
import Flag from './Flag';
import { ARIA } from '@/lib/aria';
import { useCart } from './CartProvider';
import { TOURS, UI as TOURS_UI } from '@/data/tours';
import { DISCOVER_UI } from '@/data/discover';
import { invalidContactField, sendBookingEmailCopy } from '@/lib/contact';
import { isRouteTour } from '@/lib/routePricing';
import { DIAL_CODES, countryName } from '@/lib/dialCodes';

const BuilderMap = dynamic(() => import('./BuilderMap'), {
  ssr: false,
  loading: () => <div className="tb-map tb-map-loading" aria-hidden="true" />,
});


// Guide languages match the six site locales. Russian and French
// tours are led by a guide personally chosen by Ergin Karakoyun
// (see lang_guides_note in data/builder.ts).
type GuideLang = Locale | 'fr';

// Visible reason beside the disabled send button (cycle 251 batch):
// wording matches the actual disabled logic below (empty itinerary
// without guide-only/cart, or a place closed on the chosen date).
const SEND_DISABLED_REASON: Record<Locale, { empty: string; closed: string }> = {
  en: {
    empty: 'Add at least one place above, or choose guide only, to send your request.',
    closed: 'One selected place is closed on your date. Change the date or remove it to send your request.',
  },
  de: {
    empty: 'Fügen Sie oben mindestens einen Ort hinzu oder wählen Sie nur den Guide, um Ihre Anfrage zu senden.',
    closed: 'Ein gewählter Ort ist an Ihrem Datum geschlossen. Ändern Sie das Datum oder entfernen Sie ihn, um Ihre Anfrage zu senden.',
  },
  zh: {
    empty: '请先在上面添加至少一个地点，或选择只要导游，才能发送申请。',
    closed: '您选的一个地点在所选日期休息。请更改日期或将其移除，才能发送申请。',
  },
  tr: {
    empty: 'Talebinizi göndermek için yukarıdan en az bir mekân ekleyin ya da sadece rehber seçeneğini işaretleyin.',
    closed: 'Seçtiğiniz mekânlardan biri tarihinizde kapalı. Talebinizi göndermek için tarihi değiştirin ya da mekânı çıkarın.',
  },
  ru: {
    empty: 'Добавьте выше хотя бы одно место или выберите только гида, чтобы отправить запрос.',
    closed: 'Одно из выбранных мест закрыто в вашу дату. Измените дату или уберите его, чтобы отправить запрос.',
  },
  fr: {
    empty: 'Ajoutez au moins un lieu ci-dessus, ou choisissez le guide seul, pour envoyer votre demande.',
    closed: 'Un lieu choisi est fermé à votre date. Changez la date ou retirez-le pour envoyer votre demande.',
  },
};

const LANGS: { code: GuideLang; label: string; en: string }[] = [
  { code: 'en', label: 'ENGLISH', en: 'English' },
  { code: 'de', label: 'DEUTSCH', en: 'German' },
  { code: 'zh', label: '中文', en: 'Chinese' },
  { code: 'tr', label: 'TÜRKÇE', en: 'Turkish' },
  { code: 'ru', label: 'РУССКИЙ', en: 'Russian' },
  { code: 'fr', label: 'FRANÇAIS', en: 'French' },
];

// Ergin's start times (2026-12-03): the 10.00 start is offered only
// on the 6-hour tour.
const START_TIMES = ['8.30', '9.00', '9.30', '10.00'];

// The builder's selection items live in the shared basket plan
// (lib/cart BuilderPlan); Sel is that item shape.
type Sel = PlanSel;

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}
function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </svg>
  );
}
function ColumnsIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10l9-6 9 6z" />
      <path d="M6 21v-9M10 21v-9M14 21v-9M18 21v-9M4 21h16" />
    </svg>
  );
}
function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={`tb-chev${open ? ' open' : ''}`} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

// (The renderEm asterisk helper was retired on 2026-12-03: its only
// use, the hotel card's transfer line, was replaced by Ergin's fuller
// transportation wording, which needs no marked emphasis.)

export default function TourBuilder({ locale, prices }: { locale: Locale; prices: PriceConfig }) {
  const u = BUILDER_UI[locale];
  // One basket (Ergin, 2026-12-05): the day plan (duration, start
  // time, selected places, extras, hotel fields, food package) and
  // the shared booking meta (date, guests) live in the CartProvider,
  // the same store the fixed-tour cart and /booking use, so every
  // surface shows and sends ONE basket. The setters below keep the
  // builder's local call sites unchanged.
  const { plan, setPlan, meta, setMeta, items: rawCartItems } = useCart();
  const cartItems = rawCartItems.filter((it) => !isRouteTour(it.tourId));
  const duration = plan.duration;
  const setDuration = (d: 3 | 6) => {
    setTimeNotice(null);
    setPlan({ duration: d });
  };
  const startTime = plan.startTime;
  const setStartTime = (t: string) => setPlan({ startTime: t });
  const date = meta.date;
  const setDate = (d: string) => setMeta({ date: d });
  const guests = Math.min(8, Math.max(1, meta.people));
  const setGuests = (up: number | ((g: number) => number)) =>
    setMeta({ people: typeof up === 'function' ? up(guests) : up });
  const [lang, setLangState] = useState<GuideLang>(
    () => (plan.lang as GuideLang) || locale,
  );
  const setLang = (l: GuideLang) => setLangState(l);
  useEffect(() => {
    if (plan.lang !== lang) setPlan({ lang });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);
  const extras = plan.extras;
  const setExtras = (up: Record<string, boolean> | ((p: Record<string, boolean>) => Record<string, boolean>)) =>
    setPlan({ extras: typeof up === 'function' ? up(plan.extras) : up });
  const hotelName = plan.hotelName;
  const setHotelName = (v: string) => setPlan({ hotelName: v });
  const hotelAddr = plan.hotelAddr;
  const setHotelAddr = (v: string) => setPlan({ hotelAddr: v });
  const sel: Sel[] = plan.sel;
  const setSel = (up: Sel[] | ((p: Sel[]) => Sel[])) =>
    setPlan({ sel: typeof up === 'function' ? up(plan.sel) : up });
  const foodPkg = plan.foodPkg;
  const setFoodPkg = (v: boolean) => setPlan({ foodPkg: v });
  // Final version (Ergin, 2026-12-11): agency / own-programme guests
  // skip places and tickets and go straight to the booking request.
  const guideOnly = !!plan.guideOnly;
  const setGuideOnly = (v: boolean) => {
    // Ergin correction 2026-12-11: pressing guide-only hides only
    // section 02 (places) and must NOT scroll anywhere. Date, time,
    // language and guests in section 01 still need choosing first;
    // the guest scrolls down to booking themselves.
    setPlan({ guideOnly: v });
  };
  // Price lookup for the fixed-tour items in the shared basket,
  // built from the server-passed price config (lib/prices itself is
  // server-only and cannot be imported into this client component).
  const byId = useMemo(() => {
    const m: Record<string, TourPrice> = {};
    for (const t of prices.tours) m[t.id] = t;
    return m;
  }, [prices]);
  const [basketOpen, setBasketOpen] = useState(false);
  const [timeNotice, setTimeNotice] = useState<string | null>(null);
  // Basket-sheet shrink refusal (2026-12-05): the duration the
  // guest tried to switch to inside the sheet when the current
  // selection no longer fits it; drives the in-sheet notice.
  const [sheetDurNotice, setSheetDurNotice] = useState<number | null>(null);
  // Route numbers carry the key of the selection they were
  // computed for; a restored saved plan or a changed selection
  // can never show the previous route's numbers (live test
  // 2026-12-11: 50 min / 3.7 km shown for a 12 min selection).
  const [routeState, setRouteState] = useState<{
    key: string;
    info: { minutes: number; meters: number; carMinutes: number | null } | null;
  } | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [pending, setPending] = useState<Record<string, TicketKind>>({});
  const [pendingTier, setPendingTier] = useState<'standard' | 'vip'>('standard');
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [dial, setDial] = useState(({ de: '+49', fr: '+33', ru: '+7', zh: '+86' } as Record<string, string>)[locale] || '+90');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [requests, setRequests] = useState('');
  const [sendState, setSendState] = useState<'idle' | 'needdate' | 'needtime' | 'needhotel' | 'needcontact' | 'needplaces'>('idle');
  // Hotel search (Ergin screenshot 2026-12-11): typing "hilt" gave
  // no suggestions because the field was manual only. Live
  // suggestions from OpenStreetMap Nominatim, Istanbul bounded;
  // picking one fills name and address. Manual typing always works.
  const [hotelSug, setHotelSug] = useState<{ name: string; addr: string; lat?: number | null; lng?: number | null }[]>([]);
  const [hotelFocus, setHotelFocus] = useState(false);
  const hotelPicked = useRef(false);
  useEffect(() => {
    const q = hotelName.trim();
    if (!hotelFocus || hotelPicked.current || q.length < 3) {
      setHotelSug([]);
      return;
    }
    const ctrl = new AbortController();
    const t = window.setTimeout(async () => {
      try {
        const r = await fetch(`/api/hotel-search?q=${encodeURIComponent(q)}`, {
          signal: ctrl.signal,
        });
        const data = (await r.json()) as any;
        setHotelSug(Array.isArray(data?.hotels) ? data.hotels : []);
      } catch {
        setHotelSug([]);
      }
    }, 350);
    return () => {
      window.clearTimeout(t);
      ctrl.abort();
    };
  }, [hotelName, hotelFocus]);

  // The native date input renders inconsistently on mobile (it can show as
  // a blank box), so the field's visible text is rendered by an overlay:
  // a hint while empty, the locale-formatted chosen date once set.
  const dateText = (() => {
    if (!date) return '';
    const [y, m, d] = date.split('-').map(Number);
    if (!y || !m || !d) return date;
    return new Intl.DateTimeFormat(locale, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(y, m - 1, d));
  })();

  const fmtTime = (min: number) => {
    if (min < 60) return `${min} ${u.min_s}`;
    const h = Math.floor(min / 60);
    const r = min % 60;
    const hw = h === 1 ? u.hour_s : u.hours_s;
    return r ? `${h} ${hw} ${r} ${u.min_s}` : `${h} ${hw}`;
  };

  // Plural for the basket read-back (2026-12-04): Intl.PluralRules
  // picks the form; Russian needs one/few/many, the other locales
  // use the one/many pair from the data.
  const placeWord = (n: number) => {
    const form = new Intl.PluralRules(locale).select(n);
    if (form === 'one') return u.place_one;
    if (locale === 'ru' && form === 'few') return u.place_few;
    return u.place_many;
  };

  // Cart bar plural (2026-12-04, RU few form fixed 2026-12-05):
  // Russian needs the few form at 2/3/4 ("2 места"), so RU uses
  // placeWord for every count. Other locales keep the old rule:
  // exactly 1 place uses the singular form, reusing the same
  // place_one/place_many data as the voice read-back above. TR and
  // ZH keep places_word: their one/many forms are identical, so the
  // current "1 mekân" / "1 个景点" is already correct. Zero keeps
  // the plural ("0 places", "0 lieux").
  const cartPlaceWord = (n: number) =>
    locale === 'ru'
      ? placeWord(n)
      : n === 1 && u.place_one !== u.place_many
        ? placeWord(1)
        : u.places_word;

  const selEntry = (id: string) => sel.find((s) => s.id === id);
  // Delight layer (2026-11-30): sections and cards fade up as they
  // scroll into view; the mobile cart bar pops when the basket
  // changes. The reveal class is added from JS only, so a page
  // without JS still shows everything.
  const [pulse, setPulse] = useState(false);
  // Ergin (2026-11-30): the cart bar appears only once the guest
  // scrolls into section 04 (Build Your Own Itinerary) — never over
  // the hero or the earlier steps — and hides again when the guest scrolls
  // back above it. Once past 03 it stays up (the basket/form/footer
  // auto-hide below still takes over at the end of the page).
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const el = document.getElementById('itinerary');
    if (!el || !('IntersectionObserver' in window)) {
      const onScroll = () => setScrolled(window.scrollY > 140);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setScrolled(true);
          else if (e.boundingClientRect.top > 0) setScrolled(false);
        });
      },
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // Audit fix: never let the floating cart bar cover the basket
  // section, the booking form or the footer — it duplicates the
  // basket's own total/button there. Hide it while any is on screen.
  const [endVisible, setEndVisible] = useState(false);
  useEffect(() => {
    const els: HTMLElement[] = ['tb-basket', 'tb-booking']
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const foot = document.querySelector('footer');
    if (foot) els.push(foot as HTMLElement);
    if (!els.length) return;
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target, e.isIntersecting));
        setEndVisible([...seen.values()].some(Boolean));
      },
      { threshold: 0.04 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const firstSel = useRef(true);
  useEffect(() => {
    if (firstSel.current) {
      firstSel.current = false;
      return;
    }
    setPulse(true);
    const t = setTimeout(() => setPulse(false), 520);
    return () => clearTimeout(t);
  }, [sel, duration, extras]);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.tb-sec, .tb-card'));
    els.forEach((el) => el.classList.add('tb-reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.06 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const toggleAddon = (id: string) => {
    // Sultanahmet's combined option (Ergin, 2026-11-30): one row
    // toggles the cistern and the carpet presentation together.
    if (id === 'cistern-carpet') {
      const pair = ['nakilbent', 'nakkas-rug'];
      const both = pair.every((p) => selEntry(p));
      if (!both) {
        // Time budget (Ergin, 2026-12-05): the pair joins only if
        // its counted minutes still fit the chosen hours.
        const addMin = pair.reduce((s, p) => {
          const pa = attractionById(p);
          return s + (pa && pa.countsToTime && !selEntry(p) ? pa.minutes : 0);
        }, 0);
        if (addMin > 0 && !fitsTime(addMin)) {
          setTimeNotice(id);
          return;
        }
      }
      setTimeNotice(null);
      setSel((prev) =>
        both
          ? prev.filter((x) => !pair.includes(x.id))
          : [
              ...prev.filter((x) => !pair.includes(x.id)),
              ...pair.map((p) => ({ id: p })),
            ],
      );
      return;
    }
    if (selEntry(id)) {
      setTimeNotice(null);
      setSel((prev) => prev.filter((x) => x.id !== id));
    } else {
      const oa = attractionById(id);
      if (oa && oa.countsToTime && !fitsTime(oa.minutes)) {
        setTimeNotice(id);
        return;
      }
      setTimeNotice(null);
      setSel((prev) => [...prev, { id }]);
    }
  };
  // The Normal ticket is preselected (Ergin, 2026-12-05: fewer
  // decisions for the guest), so Add works in one tap; the choice
  // stays changeable in the expanded card and in the basket line.
  const ticketChoice = (id: string): TicketKind | undefined =>
    selEntry(id)?.ticket ?? pending[id] ?? 'normal';

  // One Bosphorus product, two yachts (Ergin, 2026-12-11): the
  // guest picks standard or luxury inside the single card.
  const yachtChoice = (): 'standard' | 'vip' =>
    selEntry('bosphorus')?.tier ?? pendingTier;
  function chooseYacht(t: 'standard' | 'vip') {
    if (selEntry('bosphorus')) {
      setSel((prev) => prev.map((x) => (x.id === 'bosphorus' ? { ...x, tier: t } : x)));
    } else {
      setPendingTier(t);
    }
  }

  function chooseTicket(id: string, t: TicketKind) {
    if (selEntry(id)) {
      setSel((prev) => prev.map((s) => (s.id === id ? { ...s, ticket: t } : s)));
    } else {
      setPending((p) => ({ ...p, [id]: t }));
    }
  }

  // Adding or removing a place must never move the guest's view
  // (Ergin, 2026-11-30: the page used to slide down then back up and
  // leave him displaced, because the card collapsed on add and the
  // browser's scroll anchoring fought the height animation). The card
  // now stays open, and the card head is pinned to its exact viewport
  // offset across the state update.
  const withCardAnchor = (id: string, apply: () => void) => {
    const el = document.getElementById(`tb-card-${id}`);
    const top = el?.getBoundingClientRect().top;
    apply();
    if (el && top !== undefined) {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const delta = el.getBoundingClientRect().top - top;
          if (delta) window.scrollBy(0, delta);
        }),
      );
    }
  };

  function add(id: string) {
    const att = attractionById(id);
    if (att && (isClosedDay(att) || isInfoOnly(att))) return;
    const a = attractionById(id);
    if (!a || selEntry(id)) return;
    // Time budget (Ergin, 2026-12-05): a place whose visit time no
    // longer fits the chosen hours is NOT added; the card explains
    // why and points at the two ways out (drop a place, or take the
    // 6-hour service).
    if (a.countsToTime && !fitsTime(a.minutes)) {
      setOpenId(id);
      setTimeNotice(id);
      return;
    }
    setTimeNotice(null);
    withCardAnchor(id, () =>
      setSel((prev) => [
        ...prev,
        { id, ticket: a.kind === 'ticket' ? ticketChoice(id) : undefined, tier: id === 'bosphorus' ? yachtChoice() : undefined },
      ]),
    );
  }

  function remove(id: string) {
    setTimeNotice(null);
    withCardAnchor(id, () =>
      setSel((prev) => prev.filter((s) => s.id !== id)),
    );
  }

  // Tapping a map pin lands here: open that attraction's card (so a
  // ticket type can be chosen there) and scroll it into view.
  function focusAttraction(id: string) {
    setOpenId(id);
    window.setTimeout(() => {
      document
        .getElementById(`tb-card-${id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  // Basket math comes from the shared helpers (data/builder.ts), so
  // the builder, the /booking review and the mobile cart bar can
  // never disagree on a number. `amount` is null only for the
  // info-only night tour, which renders its request wording.
  const totals = useMemo(
    () => builderTotals(guideOnly ? [] : sel, duration, extras, foodPkg, guests),
    // guideOnly must be a dependency: without it the totals kept
    // the agency-mode zero tickets fee after switching back
    // (Ergin screenshot 2026-12-11, 3 places and tickets fee 0).
    [sel, duration, extras, foodPkg, guests, guideOnly],
  );
  const lines = useMemo(
    () =>
      totals.lines.map((l) => ({
        sel: l.sel as Sel,
        a: l.a,
        amount: (l.a.kind === 'request' ? null : l.amount) as number | null,
      })),
    [totals],
  );
  // The basket's TOTAL TICKETS FEE row counts ticketed places only;
  // the yacht's per-group price is not a ticket.
  const ticketsFeeTotal = totals.ticketsFee;
  // Extras are priced per group and simply add to the total when
  // ticked. The hotel extra is the only available one today; its
  // fields and its basket line key off its id, not off a meeting
  // choice. (Unavailable extras never reach the totals.)
  const hotelExtra = TOUR_EXTRAS.find((e) => e.id === 'hotel-pickup');
  const hotelOn = !!extras['hotel-pickup'];
  // Private car is fully independent (Ergin, 2026-12-11): guide to
  // the hotel only, guide plus car, or car only.
  const carOn = !!extras['vehicle-transfer'];
  const routeKey = [
    sel.map((x) => x.id).join(','),
    hotelOn ? 'hotel' : '',
    carOn ? 'car' : '',
    plan.hotelLat ?? '',
    plan.hotelLng ?? '',
  ].join('|');
  const routeInfo =
    routeState && routeState.key === routeKey ? routeState.info : null;
  const total = totals.total;
  const visitMinutes = totals.visitMinutes;
  // Walking time comes from the live OSRM route (reported by the map);
  // when no route is available it simply adds nothing.
  const walkMinutes =
    routeInfo && routeInfo.minutes > 0 ? routeInfo.minutes : null;
  const totalMinutes = visitMinutes + (walkMinutes ?? 0);
  const overTime = totalMinutes > duration * 60;
  // Time budget (Ergin, 2026-12-05): what is left of the chosen
  // hours once the selected places' visit times and the route's
  // walking time are taken out. Adds that would not fit are blocked.
  // The math is the shared helper (lib/route), so the /booking
  // review always shows the same remaining time as the builder.
  const remainingMinutes = planRemainingMinutes(duration, visitMinutes, walkMinutes);
  const fitsTime = (addMinutes: number) =>
    visitMinutes + addMinutes + (walkMinutes ?? 0) <= duration * 60;

  // Closed days (Ergin, 2026-11-30): Topkapı Palace is closed on
  // Tuesdays and the Grand Bazaar on Sundays. A selected place is
  // never dropped silently when the date lands on its closed day:
  // the booking form names it and blocks submission instead
  // (closed-day guard, 2026-12-03).
  const tourDay = (() => {
    if (!date) return null;
    const [y, mo, d] = date.split('-').map(Number);
    if (!y || !mo || !d) return null;
    return new Date(y, mo - 1, d).getDay();
  })();
  // Closed-day attractions (Topkapı on Tuesdays, Grand Bazaar on
  // Sundays) STAY VISIBLE but disabled — Ergin, 2026-11-30: the card
  // must not vanish; it greys out and cannot be selected that day.
  const isClosedDay = (a: (typeof ATTRACTIONS)[number]) =>
    (tourDay === 2 && a.id === 'topkapi') ||
    (tourDay === 0 && a.id === 'grand-bazaar');
  // The night tour is INFO-ONLY (Ergin, 2026-11-30): the card is
  // always visible for reading but can never be added — reservations
  // open in May 2027. This supersedes the Saturday/season rule.
  const isInfoOnly = (a: (typeof ATTRACTIONS)[number]) => a.id === 'topkapi-night';
  // Food tour first, best seller (Ergin, 2026-12-11).
  const visibleAttractions = ATTRACTIONS.filter((a) => !a.addonOnly).sort(
    (x, y) => (x.id === 'food-tour' ? -1 : y.id === 'food-tour' ? 1 : 0),
  );

  // Closed-day guard (2026-12-03): the selected places whose closed
  // day matches the date picked in the booking form. They stay in
  // the basket; the form shows a notice per place and submission is
  // blocked until the guest moves the date or drops the place.
  const closedConflicts =
    tourDay === null
      ? []
      : lines.filter((l) => isClosedDay(l.a)).map((l) => l.a);

  // The 10.00 start belongs to the 6-hour tour only: falling back to
  // the 3-hour tour CLEARS a chosen 10.00 start (never substitutes
  // another time silently), so the guest picks again in the form.
  useEffect(() => {
    if (duration === 3 && startTime === '10.00') setStartTime('');
  }, [duration, startTime]);

  // A sheet shrink refusal goes stale the moment the selection
  // changes: with a place removed, the smaller day may fit again.
  useEffect(() => {
    setSheetDurNotice(null);
  }, [sel]);

  const mapStops = useMemo(
    () =>
      lines.map((l) => ({
        id: l.a.id,
        name: l.a.content[locale].name,
        lat: l.a.lat,
        lng: l.a.lng,
      })),
    [lines, locale],
  );
  // The Bosphorus yachts (kind 'group') and the food tour block
  // (kind 'block', a cross-Bosphorus route of its own) are not
  // walking stops: they stay out of the route polyline and the
  // walking-time calculation entirely, and the yachts reach the map
  // only as unnumbered boat markers. Their durations still count in
  // the basket totals (countsToTime).
  const routeStops = useMemo(
    () =>
      mapStops.filter((s) => {
        const k = attractionById(s.id)?.kind;
        return k !== 'group' && k !== 'block';
      }),
    [mapStops],
  );
  const boatStops = useMemo(
    () => mapStops.filter((s) => attractionById(s.id)?.kind === 'group'),
    [mapStops],
  );
  // The itinerary attractions are always pinned on the map (the night
  // tour and the yachts have no fixed stop, so they are not pinned);
  // closed-day attractions keep their pin, dimmed (Ergin, 2026-11-30).
  // Final version (2026-12-11): the booking map shows the meeting
  // point and the chosen places only, no pin clutter.
  const mapAllStops = useMemo(
    () =>
      routeStops.map((st) => ({
        ...st,
        name: attractionById(st.id)?.content[locale].pin ?? st.name,
        closed: false,
      })),
    [routeStops, locale],
  );
  // One meeting point, no contradiction (Ergin, 2026-12-11): with
  // the hotel meeting on, the meeting point IS the guest's hotel in
  // the basket, the WhatsApp text and on the map. Its pin uses the
  // picked hotel's coordinates; a manually typed hotel has none, so
  // no start pin is drawn and Four Seasons never poses as the
  // meeting point. With the extra off, the free meeting point is
  // in front of Four Seasons Hotel Istanbul at Sultanahmet.
  const hotelMeeting = hotelOn;
  // Car only: the car collects the guest at the hotel and brings
  // them to the meeting point, where the guide waits in front of
  // Four Seasons. The map starts at the hotel pickup so the guest
  // sees their hotel; the basket and WhatsApp name both places.
  const carOnly = carOn && !hotelOn;
  const hotelStart = hotelMeeting || carOnly;
  const mapStart = hotelStart
    ? plan.hotelLat != null && plan.hotelLng != null
      ? { lat: plan.hotelLat, lng: plan.hotelLng }
      : null
    : START_POINT;
  const mapStartLabel = hotelMeeting
    ? hotelName.trim()
      ? `${u.map_start_hotel}: ${hotelName.trim()}`
      : u.map_start_hotel
    : carOnly
      ? hotelName.trim()
        ? `${u.map_start_car}: ${hotelName.trim()}`
        : u.map_start_car
      : u.map_start_fs;

  // One-line live summary under the map: the Sultanahmet walking fact
  // before any selection, then the stop count, plus the OSRM walking
  // distance/time once the route covers 2+ stops.
  const mapSummary = (() => {
    const n = mapStops.length;
    if (n === 0) return u.map_fact;
    const stopsText =
      n === 1 ? u.map_stop_1 : u.map_stops_n.replace('{n}', String(n));
    if (n >= 2 && routeInfo && routeInfo.minutes > 0) {
      const dist = fmtDistance(routeInfo.meters, locale);
      const walk = `${stopsText} · ${dist} · ${fmtTime(routeInfo.minutes)} ${u.map_onfoot}`;
      return carOn && routeInfo.carMinutes
        ? `${walk} · ${u.car_time_label}: ${fmtTime(routeInfo.carMinutes)}`
        : walk;
    }
    return stopsText;
  })();

  // The tour map lives inside the basket section (Ergin, 2026-12-03):
  // prices first, then the programme on the map, then the booking
  // request. It is passed to the basket panel as an extra block, so
  // the mobile basket sheet keeps the plain panel without a map.
  const basketMap = (
    <div className="tb-basket-map">
      <h4 className="tb-sub-title">{u.s4}</h4>
      <p className="tb-sec-sub">{carOn ? u.s4_sub_car : u.s4_sub}</p>
      <BuilderMap
        stops={routeStops}
        boatStops={boatStops}
        allStops={mapAllStops}
        start={mapStart}
        startLabel={mapStartLabel}
        hotelStart={hotelStart && mapStart !== null}
        routeKey={routeKey}
        onRoute={(info, key) => setRouteState({ key, info })}
        onFocus={focusAttraction}
        locale={locale}
      />
      <p className="tb-map-summary">{mapSummary}</p>
    </div>
  );

  function priceLine(a: (typeof ATTRACTIONS)[number]): string {
    if (a.kind === 'ticket' && a.ticket) {
      const p = fmtMoney('EUR', a.ticket.normal);
      return locale === 'zh'
        ? `${p} 起 ${u.per_person}`
        : `${u.from_word} ${p} ${u.per_person}`;
    }
    if (a.kind === 'group' && a.groupPrice) {
      const p = fmtMoney('EUR', a.groupPrice);
      return locale === 'zh'
        ? `${p} 起 ${u.per_group}`
        : `${u.from_word} ${p} ${u.per_group}`;
    }
    // Food tour block: no price exists for the block itself, the
    // card shows its 3-hour block tag instead (Ergin, 2026-12-05).
    if (a.kind === 'block') return u.food_block_tag;
    if (a.kind === 'request') return u.request_word;
    return u.free_word;
  }

  const fullPhone = phone.trim()
    ? `${dial} ${phone.trim().replace(/^0+/, '')}`
    : '';

  // The checks both send paths share (Ergin, 2026-12-05): no
  // closed-day conflict, a start time chosen, and the hotel meeting
  // has its hotel name, and first name, surname, email and phone
  // are all present and valid (Ergin, 2026-12-11). 'closed' scrolls to the
  // guard instead of setting an error state, as the email path has
  // always done.
  function checkSend(): 'ok' | 'closed' | 'needdate' | 'needtime' | 'needhotel' | 'needcontact' | 'needplaces' {
    // Empty itinerary guard (cycle 231): guide-only mode and a cart
    // with fixed tours are legitimate sends; a plan with no places,
    // no guide-only choice and an empty cart is not a booking.
    if (sel.length === 0 && !guideOnly && cartItems.length === 0) {
      document
        .getElementById('itinerary')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return 'needplaces';
    }
    const bad = invalidContactField({ name, surname, email, phone });
    if (bad) {
      const id = { name: 'tb-name', surname: 'tb-surname', email: 'tb-email', phone: 'tb-phone' }[bad];
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => el?.focus(), 350);
      return 'needcontact';
    }
    if (!date) {
      document
        .getElementById('tb-date')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return 'needdate';
    }
    if (closedConflicts.length > 0) {
      document
        .getElementById('tb-closed-guard')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return 'closed';
    }
    if (!startTime) return 'needtime';
    if ((hotelOn || carOn) && !hotelName.trim()) {
      document
        .getElementById('tb-extras')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return 'needhotel';
    }
    return 'ok';
  }

  // The one request text for the whole basket: this day plan plus
  // the fixed tours in the cart, exactly as the email path has
  // always assembled it. Both send paths use it, so a guest with a
  // mixed basket never has to leave the builder to send.
  // Google Maps link with the meeting point and every chosen stop,
  // so Ergin and the guest open the same route (2026-12-11).
  function mapLink(): string {
    const origin =
      hotelStart && plan.hotelLat != null && plan.hotelLng != null
        ? `${plan.hotelLat},${plan.hotelLng}`
        : hotelStart && hotelName.trim()
          ? encodeURIComponent(`${hotelName.trim()} Istanbul`)
          : `${START_POINT.lat},${START_POINT.lng}`;
    if (routeStops.length === 0) {
      return `https://www.google.com/maps/search/?api=1&query=${
        hotelStart && hotelName.trim()
          ? encodeURIComponent(`${hotelName.trim()} Istanbul`)
          : encodeURIComponent('Four Seasons Hotel Istanbul at Sultanahmet')
      }`;
    }
    const dest = routeStops[routeStops.length - 1];
    const way = routeStops
      .slice(0, -1)
      .map((st) => `${st.lat},${st.lng}`)
      .join('|');
    return (
      `https://www.google.com/maps/dir/?api=1&origin=${origin}` +
      `&destination=${dest.lat},${dest.lng}` +
      (way ? `&waypoints=${encodeURIComponent(way)}` : '') +
      '&travelmode=walking'
    );
  }

  function buildRequestText(): string {
    const L: string[] = ['NEW TOUR BUILDER REQUEST: BYZIST website', ''];
    L.push(`Tour duration: ${duration} hours (private guide ${fmtMoney('EUR', GUIDE_FEES[duration])} / group)`);
    L.push(`Date: ${date || '-'}`);
    L.push(`Start time: ${startTime}`);
    L.push(`Guests: ${guests}`);
    L.push(`Guide language: ${LANGS.find((l) => l.code === lang)?.en || 'English'}`);
    L.push(
      guideOnly
        ? 'Service: GUIDE ONLY (agency or own programme, places and tickets handled by the guest)'
        : 'Service: custom day built on the website',
    );
    if (hotelOn && hotelExtra) {
      // The hotel IS the meeting point (Ergin, 2026-12-11): name and
      // address only, no Four Seasons line beside it.
      L.push(`Meeting point: ${hotelName.trim()}`);
      if (hotelAddr.trim()) L.push(`Hotel address: ${hotelAddr.trim()}`);
      L.push(`Tour extra: meet your guide at your hotel (+${fmtMoney('EUR', hotelExtra.price)} / group)`);
    } else {
      L.push('Meeting point: You will meet your guide in front of Four Seasons Hotel Istanbul at Sultanahmet.');
    }
    if (carOn) {
      const car = TOUR_EXTRAS.find((e) => e.id === 'vehicle-transfer');
      if (carOnly) {
        L.push(`Private car pickup: ${hotelName.trim()}`);
        if (hotelAddr.trim()) L.push(`Hotel address: ${hotelAddr.trim()}`);
        L.push('The car brings the guest to the meeting point in front of Four Seasons Hotel Istanbul at Sultanahmet, where the guide meets them.');
      }
      L.push(
        `Tour extra: private car (from ${fmtMoney('EUR', car?.price ?? 0)} / group, cash on the tour day)`,
      );
    }
    L.push('', 'Itinerary:');
    if (guideOnly) L.push('(guide only, own programme)');
    else if (lines.length === 0) L.push('(no attractions selected)');
    lines.forEach((l, i) => {
      const en = l.a.content.en;
      if (l.a.kind === 'ticket' && l.sel.ticket) {
        L.push(
          `${i + 1}. ${en.name}, ${l.sel.ticket === 'fast' ? 'Fast-Track' : 'Normal'} ticket × ${guests} guests, ${fmtMoney('EUR', l.amount ?? 0)}`,
        );
      } else if (l.a.kind === 'group') {
        L.push(`${i + 1}. ${en.name}, ${l.sel.tier === 'vip' ? 'Luxury yacht, drinks included' : 'Private yacht'}, ${fmtMoney('EUR', l.amount ?? 0)} / group`);
      } else if (l.a.kind === 'block') {
        // Food tour block: 3 hours of the service, no price of its
        // own; the package line states which way the tastings go.
        L.push(`${i + 1}. ${en.name}, 3-hour block of the tour (no extra charge)`);
        if (foodPkg) {
          L.push(
            `   Tasting package: YES, ${fmtMoney('EUR', FOOD_PACKAGE_EUR)} / person × ${guests} guests, ${fmtMoney('EUR', FOOD_PACKAGE_EUR * guests)} (ferry and all tastings included)`,
          );
        } else {
          L.push('   Tasting package: no, guests buy their own tastings at the stops');
        }
      } else if (l.a.kind === 'request') {
        L.push(`${i + 1}. ${en.name}, PRICE ON REQUEST (seasonal evening programme)`);
      } else {
        L.push(`${i + 1}. ${en.name}, Free`);
      }
    });
    if (lines.some((l) => l.a.kind === 'group')) {
      L.push(plan.yachtDeparture === 'hotel' || extras['yacht-hotel-pickup']
        ? 'Yacht departure: the yacht picks the guest up at their hotel on the water (+' + fmtMoney('EUR', TOUR_EXTRAS.find((e) => e.id === 'yacht-hotel-pickup')?.price ?? 50) + ' / group).'
        : 'Yacht departure: Cibali, Kadir Has Üniversitesi, Haliç. Map: ' + YACHT_DEPARTURE.maps);
      if (extras['yacht-guide']) L.push('Yacht extra: guide joins the yacht tour (+' + fmtMoney('EUR', TOUR_EXTRAS.find((e) => e.id === 'yacht-guide')?.price ?? 100) + ' / group).');
    }
    L.push('', `Estimated total: ${fmtMoney('EUR', total)}`);
    L.push(
      `Deposit to confirm (${prices.depositPercent}%): ${fmtMoney('EUR', Math.round(total * prices.depositPercent) / 100)}`,
    );
    L.push('', 'Meeting point and route map:', mapLink());
    // One basket (Ergin, 2026-12-05): fixed tours added from their
    // pages ride in the SAME basket and the SAME request.
    if (cartItems.length > 0) {
      const per = cartTotals(cartItems, byId, 25);
      L.push('', 'Also in the basket:');
      cartItems.forEach((it, i) => {
        const tp = byId[it.tourId];
        const nm = TOURS[it.tourId]?.content.en.name ?? it.tourId;
        const parts = [nm];
        if (it.date) parts.push(it.date);
        parts.push(`${it.people} guests`);
        if (it.ticket && tp?.ticket) parts.push('entrance tickets included');
        if (it.skip) parts.push('skip-the-line upgrade');
        if (it.tier) parts.push(`${it.tier} yacht`);
        if (it.foodPkg) parts.push('tasting package included');
        L.push(
          `${i + 1}. ${parts.join(', ')}${tp ? `, ${Object.entries(lineComponents(tp, it)).map(([c, v]) => fmtMoney(c, v)).join(' + ')}` : ''}`,
        );
      });
      const cartEUR = Object.entries(per).reduce(
        (s, [cur, t]) => s + convertTo(cur, t.subtotal, 'EUR'),
        0,
      );
      L.push(`Combined estimated total: ${fmtMoney('EUR', total + cartEUR)}`);
    }
    L.push(`Total attraction visit time: ${visitMinutes} min (queues and security additional)`);
    if (walkMinutes !== null) {
      L.push(`Estimated walking time (live route): ${walkMinutes} min`);
      L.push(`Total time needed: ${totalMinutes} min`);
    }
    L.push('', `Name: ${name.trim()} ${surname.trim()}`);
    L.push(`WhatsApp: ${fullPhone}`);
    L.push(`Email: ${email.trim()}`);
    if (requests.trim()) L.push('', `Special requests:`, requests.trim());
    return L.join('\n');
  }


  function submitWhatsApp() {
    const check = checkSend();
    if (check !== 'ok') {
      if (check !== 'closed') setSendState(check);
      return;
    }
    const text = buildRequestText();
    sendBookingEmailCopy(text, { name, surname, email, phone }, fullPhone);
    window.open(
      `https://wa.me/${prices.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  }

  // Final-review summary header (Ergin, 2026-12-05): the tour in one
  // line (private tour, guests, date, start time) plus correction
  // links back to every decision: duration, guests, date, start
  // time and places, the pattern Ergin circled on the competitor's
  // panel. Date and start time live in the booking form (section
  // 06), so those links land on the form's first fields; places
  // land on section 04.
  const scrollToId = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  // Close-then-jump (Hamed's phone test, 2026-12-05): inside the
  // mobile basket sheet a correction link must close the sheet
  // BEFORE it scrolls, or the fixed sheet stays open on top of the
  // very section the guest was sent to change. The same pattern the
  // sheet's review button already uses. Outside the sheet (the
  // section 05 panel, the desktop summary card) nothing covers the
  // target, so a plain scroll stays correct there.
  const renderSummaryHeader = (inSheet: boolean) => {
    const go = (id: string) => {
      if (!inSheet) {
        scrollToId(id);
        return;
      }
      setBasketOpen(false);
      window.setTimeout(() => scrollToId(id), 60);
    };
    return (
      (sel.length > 0 || guideOnly) && (
        <div className="tb-sum-head">
          <p className="tb-sum-head-line">
            {u.summary_tour} · {u.guests_count.replace('{n}', String(guests))}
            {date ? ` · ${dateText}` : ''}
            {startTime ? ` · ${startTime}` : ''}
          </p>
          <p className="tb-sum-head-links">
            <button
              type="button"
              className="tb-change-link"
              onClick={() => go('tb-duration')}
            >
              {duration} {u.hours_word} · {u.change_btn}
            </button>
            <button
              type="button"
              className="tb-change-link"
              onClick={() => go('tb-guests')}
            >
              {guests} {guests === 1 ? u.guest_one : u.guest_many} · {u.change_btn}
            </button>
            <button
              type="button"
              className="tb-change-link"
              onClick={() => go('tb-date')}
            >
              {date ? dateText : u.sum_date} · {u.change_btn}
            </button>
            <button
              type="button"
              className="tb-change-link"
              onClick={() => go('tb-start')}
            >
              {startTime || u.sum_time} · {u.change_btn}
            </button>
            <button
              type="button"
              className="tb-change-link"
              onClick={() => go('itinerary')}
            >
              {sel.length} {placeWord(sel.length)} · {u.change_btn}
            </button>
          </p>
        </div>
      )
    );
  };

  // Fixed-tour items in the same basket (Ergin, 2026-12-05): the
  // builder basket lists them too, with a combined estimate; the
  // full review and both send actions live on the booking page.
  const cartEUR =
    cartItems.length > 0
      ? Object.entries(cartTotals(cartItems, byId, prices.depositPercent)).reduce(
          (s, [cur, t]) => s + convertTo(cur, t.subtotal, 'EUR'),
          0,
        )
      : 0;
  const cartAlso = cartItems.length > 0 && (
    <div className="tb-cart-also">
      <p className="tb-total-added">{u.also_in_basket}</p>
      {cartItems.map((it, i) => {
        const tp = byId[it.tourId];
        if (!tp) return null;
        return (
          <div className="tb-line" key={i}>
            <span>{TOURS[it.tourId]?.content[locale].name ?? it.tourId}</span>
            <span className="tb-line-amt">{fmtComponentsDisp(lineComponents(tp, it))}</span>
          </div>
        );
      })}
      <div className="tb-line">
        <span>{u.combined_label}</span>
        <span className="tb-line-amt">{fmtMoney('EUR', total + cartEUR)}</span>
      </div>
      <a className="tb-review-btn" href={`/${locale}/booking`}>
        {TOURS_UI[locale].your_booking}
      </a>
    </div>
  );

  // Basket-sheet duration toggle (2026-12-05): same shared setter
  // as the section 01 cards, plus the sheet-only shrink guard.
  // Shrinking 6h to 3h while the selected places (visits + walking)
  // run past 180 minutes is refused with Ergin's own time_full
  // wording inside the sheet, and the duration stays where it was;
  // the section 01 cards keep their unconditional behaviour.
  const trySheetDuration = (h: 3 | 6) => {
    if (h === duration) {
      setSheetDurNotice(null);
      return;
    }
    if (h === 3 && totalMinutes > 180) {
      setSheetDurNotice(h);
      return;
    }
    setSheetDurNotice(null);
    setDuration(h);
  };

  // Basket panel contents — one implementation, two homes: the
  // section panel (desktop sidebar / mobile flow) and the mobile
  // basket sheet that opens from the sticky bottom bar. Same state
  // and handlers, so both always show the same basket.
  const renderBasketInner = (inSheet: boolean, extraBlock?: ReactNode) => (
    <>
            {renderSummaryHeader(inSheet)}
            {/* Inline editors, sheet only (Hamed, 2026-12-05): the
                two simple choices, duration and guests, change
                right here in the basket instead of sending the
                guest back up the page. Same shared state and
                handlers as sections 01 and 02, so the header line,
                the totals and the remaining time update in place.
                Date, start time and places keep their correction
                links above, which now close the sheet first. */}
            {inSheet && sel.length > 0 && (
              <div className="tb-sheet-edit">
                <div className="tb-sheet-edit-col">
                  <span className="tb-sheet-edit-label">{u.time_q}</span>
                  <div className="tb-sheet-dur">
                    {([3, 6] as const).map((h) => (
                      <button
                        key={h}
                        type="button"
                        className={`tb-duration-card tb-duration-card-sm${duration === h ? ' on' : ''}`}
                        onClick={() => trySheetDuration(h)}
                        aria-pressed={duration === h}
                      >
                        <span className="tb-duration-big">
                          {h} {u.hours_word}
                        </span>
                        <span className="tb-duration-price">
                          {fmtMoney('EUR', GUIDE_FEES[h])}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="tb-sheet-edit-col">
                  <span className="tb-sheet-edit-label">{u.guests_label}</span>
                  <div className="tb-stepper">
                    <button
                      type="button"
                      aria-label="−"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      disabled={guests <= 1}
                    >
                      −
                    </button>
                    <span className="tb-stepper-val">{guests}</span>
                    <button
                      type="button"
                      aria-label="+"
                      onClick={() => setGuests((g) => Math.min(8, g + 1))}
                      disabled={guests >= 8}
                    >
                      +
                    </button>
                  </div>
                </div>
                {sheetDurNotice !== null && (
                  <p className="tb-hint" role="alert">
                    {u.time_full.replace('{h}', String(sheetDurNotice))}
                  </p>
                )}
              </div>
            )}
            {sel.length === 0 && <p className="tb-basket-empty">{u.basket_empty}</p>}
            {sel.length === 0 && (
              <button
                type="button"
                className="tb-suggest6"
                onClick={() => setDuration(6)}
                aria-pressed={duration === 6}
              >
                {u.basket_suggest6}
              </button>
            )}
            {/* Conversational voice layer (2026-12-04): the read-back
                summary, in Ergin's voice, built from the live basket
                state. Shown only once places are in with visit time. */}
            {!guideOnly && sel.length > 0 && visitMinutes > 0 && (
              <p className="tb-voice">
                {u.voice_basket
                  .replace('{places}', `${sel.length} ${placeWord(sel.length)}`)
                  .replace('{time}', fmtTime(visitMinutes))
                  .replace('{h}', String(duration))}
              </p>
            )}
            <div className="tb-line">
              <span>{u.guide_line.replace('{h}', String(duration))}</span>
              <span className="tb-line-amt">{fmtMoney('EUR', GUIDE_FEES[duration])}</span>
            </div>
            <p className="tb-total-added">
              {u.total_added}: {sel.length}
            </p>
            {lines.map((l) => (
              <Fragment key={l.a.id}>
              <div className="tb-line tb-line-attraction">
                <span className="tb-line-name">
                  {l.a.content[locale].name}
                  {l.a.kind === 'ticket' && l.sel.ticket && (
                    <span className="tb-line-detail">
                      <select
                        className={`tb-line-select${l.sel.ticket === 'fast' ? ' tb-fast-gold' : ''}`}
                        value={l.sel.ticket}
                        onChange={(e) => chooseTicket(l.a.id, e.target.value as TicketKind)}
                        aria-label={l.a.content[locale].name}
                        // F19 (cycle 48): the expanded card radios are
                        // disabled when this place is closed on the
                        // selected date; the basket select must agree.
                        disabled={isClosedDay(l.a)}
                      >
                        <option value="normal">{u.ticket_normal}</option>
                        <option value="fast">{u.ticket_fast}</option>
                      </select>
                      {' · '}
                      {guests}{' '}
                      {guests === 1 ? u.guest_one : u.guest_many}
                      {' · '}
                      {u.approx} {fmtTime(l.a.minutes)}
                      {' · '}
                      {u.entrance_line.replace(
                        '{price}',
                        fmtMoney(
                          'EUR',
                          l.a.ticket![l.sel.ticket === 'fast' ? 'fast' : 'normal'],
                        ),
                      )}
                    </span>
                  )}
                  {l.a.kind === 'group' && (
                    <span className="tb-line-detail">
                      {l.sel.tier === 'vip' ? u.yacht_vip : u.yacht_standard} · {fmtMoney('EUR', l.amount ?? 0)} {u.per_group}
                      {' · '}
                      {guests} {guests === 1 ? u.guest_one : u.guest_many}
                      {' · '}
                      {u.approx} {fmtTime(l.a.minutes)}
                    </span>
                  )}
                  {l.a.kind === 'free' && l.a.minutes > 0 && (
                    <span className="tb-line-detail">
                      {guests} {guests === 1 ? u.guest_one : u.guest_many}
                      {' · '}
                      {l.a.minTime ? u.min_word : u.approx} {fmtTime(l.a.minutes)}
                    </span>
                  )}
                  {l.a.kind === 'block' && (
                    <span className="tb-line-detail">
                      {u.approx} {fmtTime(l.a.minutes)}
                      <label className="tb-line-pkg">
                        <input
                          type="checkbox"
                          checked={foodPkg}
                          onChange={(e) => setFoodPkg(e.target.checked)}
                        />{' '}
                        {u.food_pkg_title} +{fmtMoney('EUR', FOOD_PACKAGE_EUR)} {u.per_person}
                      </label>
                      {!foodPkg && <span>{u.food_own_line}</span>}
                    </span>
                  )}
                </span>
                <span className="tb-line-right">
                  <span className="tb-line-amt">
                    {l.amount === null
                      ? u.request_word
                      : l.a.kind === 'free'
                        ? u.free_word
                        : l.a.kind === 'block'
                          ? u.food_nocharge
                          : fmtMoney('EUR', l.amount)}
                  </span>
                  <button
                    type="button"
                    className="tb-line-x"
                    onClick={() => remove(l.a.id)}
                    aria-label={`${u.remove_btn} ${l.a.content[locale].name}`}
                  >
                    ×
                  </button>
                </span>
              </div>
              {l.a.kind === 'block' && foodPkg && (
                <>
                  <div className="tb-line tb-line-pkgrow">
                    <span className="tb-line-name">
                      {u.food_pkg_title}
                      <span className="tb-line-detail">
                        {fmtMoney('EUR', FOOD_PACKAGE_EUR)} × {guests}{' '}
                        {guests === 1 ? u.guest_one : u.guest_many}
                      </span>
                    </span>
                    <span className="tb-line-amt">
                      {fmtMoney('EUR', FOOD_PACKAGE_EUR * guests)}
                    </span>
                  </div>
                  <p className="tb-pkg-list">{u.food_pkg_line}</p>
                </>
              )}
              </Fragment>
            ))}
            <div className="tb-line">
              <span>{u.tickets_total_label}</span>
              <span className="tb-line-amt">{fmtMoney('EUR', ticketsFeeTotal)}</span>
            </div>
            {TOUR_EXTRAS.filter((ex) => extraApplies(ex, sel) && extras[ex.id]).map((ex) => (
              <div className="tb-line" key={ex.id}>
                <span>{ex.id === 'hotel-pickup' ? u.hotel_line : u[ex.titleKey]}</span>
                <span className="tb-line-right">
                  <span className="tb-line-amt">{fmtMoney('EUR', ex.price)}</span>
                  <button
                    type="button"
                    className="tb-line-x"
                    onClick={() => setExtras((p) => ({ ...p, [ex.id]: false }))}
                    aria-label={`${u.remove_btn} ${ex.id === 'hotel-pickup' ? u.hotel_line : u[ex.titleKey]}`}
                  >
                    ×
                  </button>
                </span>
              </div>
            ))}
            <div className="tb-total-row">
              <span>{u.total_label}</span>
              <span className="tb-total-amt tb-total-pop" key={total}>{fmtMoney('EUR', total)}</span>
            </div>
            <div className="tb-visit-row">
              <span>{u.visit_label}</span>
              <span className="tb-visit-amt">{fmtTime(visitMinutes)}</span>
            </div>
            {walkMinutes !== null && (
              <>
                <div className="tb-visit-row">
                  <span>{u.walk_label}</span>
                  <span className="tb-visit-amt">{fmtTime(walkMinutes)}</span>
                </div>
                <div className="tb-visit-row tb-visit-total">
                  <span>{u.total_time_label}</span>
                  <span className="tb-visit-amt">{fmtTime(totalMinutes)}</span>
                </div>
              </>
            )}
            {routeInfo !== null && routeInfo.meters > 0 && (
              <div className="tb-visit-row">
                <span>{u.dist_label}</span>
                <span className="tb-visit-amt">{fmtDistance(routeInfo.meters, locale)}</span>
              </div>
            )}
            {carOn && routeInfo?.carMinutes != null && (
              <div className="tb-visit-row">
                <span>{u.car_time_label}</span>
                <span className="tb-visit-amt">{fmtTime(routeInfo.carMinutes)}</span>
              </div>
            )}
            <div className="tb-visit-row">
              <span>{u.time_left}</span>
              <span className="tb-visit-amt">{fmtTime(Math.max(0, remainingMinutes))}</span>
            </div>
            <ul className="tb-basket-notes">
              {u.visit_bullets.map((l: string, i: number) => (
                <li key={i}>{l}</li>
              ))}
              <li>{u.fast_note}</li>
            </ul>
            {overTime && (
              <p className="tb-warning" role="alert">
                {u.warn_over
                  .replace('{time}', fmtTime(totalMinutes))
                  .replace('{h}', String(duration))}
              </p>
            )}
            {cartAlso}
            {extraBlock}
            <button
              type="button"
              className="tb-review-btn"
              onClick={() => {
                if (inSheet) setBasketOpen(false);
                document.getElementById('tb-booking')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {u.review_btn}
            </button>
    </>
  );

  // Booking summary card (2026-12-04): on desktop the booking form
  // sat in a capped-width column and the right half of section 06
  // was empty space. The form now shares the section with this
  // recap card, the standard form-beside-summary checkout pattern.
  // Every value comes from the same live builder state the step 05
  // basket uses, and every label is an existing builder string.
  // Read-only: no selects, no remove buttons, no submit behaviour
  // here. Hidden below desktop width, where step 05 and the basket
  // sheet already carry the same recap in the stacked flow.
  const bookingSummary = (
    <aside className="tb-summary" aria-label={u.s5}>
      <h4 className="tb-summary-title">{u.s5}</h4>
      {renderSummaryHeader(false)}
      {!guideOnly && sel.length > 0 && visitMinutes > 0 && (
        <p className="tb-voice">
          {u.voice_basket
            .replace('{places}', `${sel.length} ${placeWord(sel.length)}`)
            .replace('{time}', fmtTime(visitMinutes))
            .replace('{h}', String(duration))}
        </p>
      )}
      <div className="tb-sum-fact">
        <span className="tb-sum-label">{u.guests_label}</span>
        <span className="tb-sum-val">
          {u.guests_count.replace('{n}', String(guests))}
        </span>
      </div>
      <div className="tb-sum-fact">
        <span className="tb-sum-label">{u.s2_fixed}</span>
        <span className="tb-sum-val">
          {hotelOn ? (
            <>
              {hotelName.trim() || u.meet_hotel_title}
              {hotelAddr.trim() && (
                <span className="tb-line-detail">{hotelAddr.trim()}</span>
              )}
            </>
          ) : carOnly ? (
            <>
              {u.car_pickup_line}
              {hotelName.trim() && (
                <span className="tb-line-detail">{hotelName.trim()}</span>
              )}
              <span className="tb-line-detail">{u.meet_guide_desc}</span>
            </>
          ) : (
            u.meet_guide_desc
          )}
        </span>
      </div>
      {date && (
        <div className="tb-sum-fact">
          <span className="tb-sum-label">{u.date_label}</span>
          <span className="tb-sum-val">{dateText}</span>
        </div>
      )}
      {startTime && (
        <div className="tb-sum-fact">
          <span className="tb-sum-label">{u.start_label}</span>
          <span className="tb-sum-val">{startTime}</span>
        </div>
      )}
      {sel.length === 0 && <p className="tb-basket-empty">{u.basket_empty}</p>}
      <div className="tb-line">
        <span>{u.guide_line.replace('{h}', String(duration))}</span>
        <span className="tb-line-amt">{fmtMoney('EUR', GUIDE_FEES[duration])}</span>
      </div>
      {lines.map((l) => (
        <Fragment key={l.a.id}>
        <div className="tb-line tb-line-attraction">
          <span className="tb-line-name">
            {l.a.content[locale].name}
            {l.a.kind === 'ticket' && l.sel.ticket && (
              <span className="tb-line-detail">
                {l.sel.ticket === 'fast' ? <span className="tb-fast-gold">{u.ticket_fast}</span> : u.ticket_normal}
                {' · '}
                {guests} {guests === 1 ? u.guest_one : u.guest_many}
                {' · '}
                {u.approx} {fmtTime(l.a.minutes)}
                {' · '}
                {u.entrance_line.replace(
                  '{price}',
                  fmtMoney(
                    'EUR',
                    l.a.ticket![l.sel.ticket === 'fast' ? 'fast' : 'normal'],
                  ),
                )}
              </span>
            )}
            {l.a.kind === 'group' && (
              <span className="tb-line-detail">
                {l.sel.tier === 'vip' ? u.yacht_vip : u.yacht_standard} · {fmtMoney('EUR', l.amount ?? 0)} {u.per_group}
                {' · '}
                {guests} {guests === 1 ? u.guest_one : u.guest_many}
                {' · '}
                {u.approx} {fmtTime(l.a.minutes)}
              </span>
            )}
            {l.a.kind === 'free' && l.a.minutes > 0 && (
              <span className="tb-line-detail">
                {guests} {guests === 1 ? u.guest_one : u.guest_many}
                {' · '}
                {l.a.minTime ? u.min_word : u.approx} {fmtTime(l.a.minutes)}
              </span>
            )}
            {l.a.kind === 'block' && (
              <span className="tb-line-detail">
                {u.approx} {fmtTime(l.a.minutes)}
                {' · '}
                {foodPkg
                  ? `${u.food_pkg_title} +${fmtMoney('EUR', FOOD_PACKAGE_EUR)} ${u.per_person}`
                  : u.food_own_line}
              </span>
            )}
          </span>
          <span className="tb-line-amt">
            {l.amount === null
              ? u.request_word
              : l.a.kind === 'free'
                ? u.free_word
                : l.a.kind === 'block'
                  ? u.food_nocharge
                  : fmtMoney('EUR', l.amount)}
          </span>
        </div>
        {l.a.kind === 'block' && foodPkg && (
          <>
            <div className="tb-line tb-line-pkgrow">
              <span className="tb-line-name">
                {u.food_pkg_title}
                <span className="tb-line-detail">
                  {fmtMoney('EUR', FOOD_PACKAGE_EUR)} × {guests}{' '}
                  {guests === 1 ? u.guest_one : u.guest_many}
                </span>
              </span>
              <span className="tb-line-amt">
                {fmtMoney('EUR', FOOD_PACKAGE_EUR * guests)}
              </span>
            </div>
            <p className="tb-pkg-list">{u.food_pkg_line}</p>
          </>
        )}
        </Fragment>
      ))}
      <div className="tb-line">
        <span>{u.tickets_total_label}</span>
        <span className="tb-line-amt">{fmtMoney('EUR', ticketsFeeTotal)}</span>
      </div>
      {TOUR_EXTRAS.filter((ex) => extraApplies(ex, sel) && extras[ex.id]).map((ex) => (
        <div className="tb-line" key={ex.id}>
          <span>{ex.id === 'hotel-pickup' ? u.hotel_line : u[ex.titleKey]}</span>
          <span className="tb-line-amt">{fmtMoney('EUR', ex.price)}</span>
        </div>
      ))}
      <div className="tb-total-row">
        <span>{u.total_label}</span>
        <span className="tb-total-amt tb-total-pop" key={total}>
          {fmtMoney('EUR', total)}
        </span>
      </div>
      <div className="tb-visit-row">
        <span>{u.visit_label}</span>
        <span className="tb-visit-amt">{fmtTime(visitMinutes)}</span>
      </div>
      {walkMinutes !== null && (
        <>
          <div className="tb-visit-row">
            <span>{u.walk_label}</span>
            <span className="tb-visit-amt">{fmtTime(walkMinutes)}</span>
          </div>
          <div className="tb-visit-row tb-visit-total">
            <span>{u.total_time_label}</span>
            <span className="tb-visit-amt">{fmtTime(totalMinutes)}</span>
          </div>
        </>
      )}
      {routeInfo !== null && routeInfo.meters > 0 && (
        <div className="tb-visit-row">
          <span>{u.dist_label}</span>
          <span className="tb-visit-amt">{fmtDistance(routeInfo.meters, locale)}</span>
        </div>
      )}
      {carOn && routeInfo?.carMinutes != null && (
        <div className="tb-visit-row">
          <span>{u.car_time_label}</span>
          <span className="tb-visit-amt">{fmtTime(routeInfo.carMinutes)}</span>
        </div>
      )}
      <div className="tb-visit-row">
        <span>{u.time_left}</span>
        <span className="tb-visit-amt">{fmtTime(Math.max(0, remainingMinutes))}</span>
      </div>
    </aside>
  );

  return (
    <div className="tb" id="builder">
      {/* ---------- Builder header ---------- */}
      {/* Builder opening in Ergin's prototype shape (2026-12-11):
          navy panel, display title in one colour, trust cards and
          the three steps. Emphasis is size and weight only. */}
      <div className="tb-head">
        <div className="wrap">
          <p className="tb-eyebrow">{u.hero_eyebrow}</p>
          <h2 className="tb-hero-title">
            <span className="tb-hero-line">{u.hero_line1}</span>
            <span className="tb-hero-line tb-hero-line-strong">{u.hero_line2}</span>
          </h2>
          <div className="tb-trust-grid">
            <p className="tb-trust-card">
              <span className="tb-trust-check"><CheckIcon /></span>
              {u.trust_guide}
            </p>
            <p className="tb-trust-card">
              <span className="tb-trust-check"><CheckIcon /></span>
              {u.trust_pay}
            </p>
          </div>
          <div className="tb-hero-steps">
            {[
              [u.hero_step1, u.hero_step1_desc],
              [u.hero_step2, u.hero_step2_desc],
              [u.hero_step3, u.hero_step3_desc],
            ].map(([t, d], i) => (
              <div className="tb-hero-step" key={t}>
                <span className="tb-hero-step-num">{i + 1}</span>
                <span>
                  <strong>{t}</strong>
                  <small>{d}</small>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap">
        {/* ---------- 01 Your tour details first: tour date, tour
            start time directly under it (Ergin, 2026-12-18), then
            guests, tour language, time available and service type,
            before places, so closed days are known before the
            day is built. The live estimated total, tickets
            included, shows from here. --- */}
        <section className="tb-sec" id="tb-details" aria-label={u.s1}>
          <h3 className="tb-sec-title">
            <span className="tb-sec-num">01</span> {u.s1}
          </h3>
          <p className="tb-hero-lead tb-lead-down">{u.hero_lead}</p>
          <div className="tb-panel tb-step1">
            <div className="tb-field">
              <label htmlFor="tb-date">{u.date_label}</label>
              <div className="tb-date">
                <span className="tb-date-icon">
                  <CalendarIcon />
                </span>
                <input
                  id="tb-date"
                  type="date"
                  min={new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Istanbul' })}
                  lang={locale === 'en' ? 'en-GB' : locale}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  // F20 (cycle 48): the native date input only opens
                  // its calendar when the (invisible) picker indicator
                  // is clicked; a click elsewhere on the field only
                  // focuses it. Open the picker on any click.
                  onClick={(e) => {
                    const el = e.currentTarget as HTMLInputElement & {
                      showPicker?: () => void;
                    };
                    try {
                      el.showPicker?.();
                    } catch {
                      // Picker already open, or no picker: ignore.
                    }
                  }}
                />
                <span className={`tb-date-text${date ? ' set' : ''}`} aria-hidden="true">
                  {date ? dateText : u.date_hint}
                </span>
              </div>
            </div>
            <div className="tb-field" id="tb-start">
              <span className="tb-field-label">{u.start_label}</span>
              <div className="tb-lang-grid tb-start-grid">
                {START_TIMES.map((t) => {
                  const only6 = t === '10.00';
                  const off = only6 && duration === 3;
                  return (
                    <button
                      key={t}
                      type="button"
                      className={`tb-lang-card${startTime === t ? ' on' : ''}`}
                      onClick={() => setStartTime(t)}
                      disabled={off}
                      aria-pressed={startTime === t}
                    >
                      {t}
                      {only6 && <span className="tb-start-hint">{u.start_only6}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
            {closedConflicts.length > 0 && (
              <div id="tb-closed-guard">
                {closedConflicts.map((a) => (
                  <div className="tb-closed-guard" role="alert" key={a.id}>
                    <p>
                      {(a.id === 'grand-bazaar'
                        ? u.closed_guard_sun
                        : u.closed_guard_tue
                      ).replace('{name}', a.content[locale].name)}
                    </p>
                    <button
                      type="button"
                      className="tb-remove-btn"
                      onClick={() => remove(a.id)}
                    >
                      {u.remove_btn}
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div className="tb-field" id="tb-guests">
              <span className="tb-field-label">{u.guests_label}</span>
              <div className="tb-stepper">
                <button
                  type="button"
                  aria-label="−"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  disabled={guests <= 1}
                >
                  −
                </button>
                <span className="tb-stepper-val">{guests}</span>
                <button
                  type="button"
                  aria-label="+"
                  onClick={() => setGuests((g) => Math.min(8, g + 1))}
                  disabled={guests >= 8}
                >
                  +
                </button>
              </div>
              <p className="tb-note">{u.guests_note}</p>
            </div>
            <div className="tb-field">
              <span className="tb-field-label">{u.lang_label}</span>
              <div className="tb-lang-grid">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    className={`tb-lang-card${lang === l.code ? ' on' : ''}`}
                    onClick={() => setLang(l.code)}
                    aria-pressed={lang === l.code}
                  >
                    <Flag code={l.code} />
                    {l.label}
                  </button>
                ))}
              </div>
              <p className="tb-note">{u.lang_guides_note}</p>
            </div>
            <div className="tb-field" id="tb-duration">
              <span className="tb-field-label">{u.time_q}</span>
              <div className="tb-duration-grid">
                {([3, 6] as const).map((h) => (
                  <button
                    key={h}
                    type="button"
                    className={`tb-duration-card${duration === h ? ' on' : ''}`}
                    onClick={() => setDuration(h)}
                    aria-pressed={duration === h}
                  >
                    {duration === h && (
                      <span className="tb-selected">
                        <CheckIcon /> {u.selected}
                      </span>
                    )}
                    <span className="tb-duration-big">
                      {h} {u.hours_word}
                    </span>
                    <span className="tb-duration-price">{fmtMoney('EUR', GUIDE_FEES[h])}</span>
                    <span className="tb-duration-upto">{u.dur_upto}</span>
                  </button>
                ))}
              </div>
              <p className="tb-fee-disclaimer">{u.fee_disclaimer}</p>
            </div>
            <span className="tb-field-label">{u.service_label}</span>
            <div className="tb-mode-grid" role="radiogroup" aria-label={u.service_label}>
              <button
                type="button"
                className={`tb-duration-card tb-mode-card${!guideOnly ? ' on' : ''}`}
                onClick={() => setGuideOnly(false)}
                aria-pressed={!guideOnly}
              >
                {!guideOnly && (
                  <span className="tb-selected">
                    <CheckIcon /> {u.selected}
                  </span>
                )}
                <span className="tb-mode-big">{u.mode_build}</span>
                <span className="tb-mode-desc">{u.mode_build_desc}</span>
              </button>
              <button
                type="button"
                className={`tb-duration-card tb-mode-card${guideOnly ? ' on' : ''}`}
                onClick={() => setGuideOnly(true)}
                aria-pressed={guideOnly}
              >
                {guideOnly && (
                  <span className="tb-selected">
                    <CheckIcon /> {u.selected}
                  </span>
                )}
                <span className="tb-mode-big">{u.mode_guide}</span>
                <span className="tb-mode-desc">{u.mode_guide_desc}</span>
              </button>
            </div>
            {guideOnly && <p className="tb-note">{u.mode_guide_note}</p>}
            <div className="tb-live-total" aria-live="polite">
              <div className="tb-line">
                <span>{u.guide_line.replace('{h}', String(duration))}</span>
                <span className="tb-line-amt">{fmtMoney('EUR', GUIDE_FEES[duration])}</span>
              </div>
              <div className="tb-line">
                <span>{u.tickets_total_label}</span>
                <span className="tb-line-amt">{fmtMoney('EUR', ticketsFeeTotal)}</span>
              </div>
              {TOUR_EXTRAS.filter((ex) => extraApplies(ex, sel) && extras[ex.id]).map((ex) => (
                <div className="tb-line" key={ex.id}>
                  <span>{ex.id === 'hotel-pickup' ? u.hotel_line : u[ex.titleKey]}</span>
                  <span className="tb-line-amt">{fmtMoney('EUR', ex.price)}</span>
                </div>
              ))}
              <div className="tb-total-row">
                <span>{u.total_label}</span>
                <span className="tb-total-amt tb-total-pop" key={total}>
                  {fmtMoney('EUR', total)}
                </span>
              </div>
              <p className="tb-note">{u.live_total_note}</p>
            </div>
          </div>
        </section>

        {/* ---------- 02 Places (skipped for guide-only) ---------- */}
        {!guideOnly && (
        <section className="tb-sec" id="itinerary" aria-label={u.s3}>
          <h3 className="tb-sec-title">
            <span className="tb-sec-num">02</span> {u.s3}
          </h3>
          <p className="tb-sec-sub">{u.s3_sub}</p>
          <p className="tb-note">{u.tap_hint}</p>
          <div className="tb-cards">
            {visibleAttractions.map((a) => {
              const c = a.content[locale];
              const open = openId === a.id;
              const added = !!selEntry(a.id);
              const choice = ticketChoice(a.id);
              const closed = isClosedDay(a);
              const infoOnly = isInfoOnly(a);
              return (
                <article className={`tb-card${a.id === 'food-tour' ? ' tb-card-featured' : ''}${open ? ' open' : ''}${added ? ' added' : ''}${closed ? ' closed' : ''}`} key={a.id} id={`tb-card-${a.id}`}>
                  {/* The head is a div with button semantics so a
                      free place can carry its own one-tap Add
                      button inside it (Ergin, 2026-12-05: no
                      expanding needed for free places). */}
                  <div
                    className="tb-card-head"
                    role="button"
                    tabIndex={0}
                    onClick={() => setOpenId(open ? null : a.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setOpenId(open ? null : a.id);
                      }
                    }}
                    aria-expanded={open}
                  >
                    {a.img ? (
                      <img src={`/img/${a.img}`} alt={c.name} loading="lazy" width={112} height={88} />
                    ) : (
                      <span className="tb-card-noimg" aria-hidden="true">
                        <ColumnsIcon />
                      </span>
                    )}
                    <span className="tb-card-main">
                      <span className="tb-card-name">
                        {c.name}
                        {a.id === 'food-tour' && (
                          <span className="tb-bestseller-badge">{u.bestseller_badge}</span>
                        )}
                        {added && (
                          <span className="tb-added-badge">
                            <CheckIcon /> {u.quick_added}
                          </span>
                        )}
                      </span>
                      <span className="tb-card-short">{c.short}</span>
                      <span className="tb-card-meta">
                        {a.kind !== 'request' && a.id !== 'food-tour' && (
                          <span className="tb-meta-time">
                            <ClockIcon /> {u.approx} {fmtTime(a.minutes)}
                          </span>
                        )}
                        {a.id !== 'grand-bazaar' && a.id !== 'food-tour' && (
                          <span className="tb-meta-price">
                            {(a.id === 'topkapi' ||
                              a.id === 'hagia-sophia' ||
                              a.id === 'basilica-cistern') &&
                            a.ticket
                              ? u.add_fee_line.replace(
                                  '{price}',
                                  fmtMoney('EUR', a.ticket.normal),
                                )
                              : priceLine(a)}
                          </span>
                        )}
                        {a.kind === 'request' && <span className="tb-night-badge">{u.night_badge}</span>}
                        {a.kind === 'free' && (
                          <button
                            type="button"
                            className={`tb-quick-add${added ? ' on' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (added) remove(a.id);
                              else add(a.id);
                            }}
                            aria-pressed={added}
                          >
                            {added ? u.quick_added : u.quick_add}
                          </button>
                        )}
                      </span>
                    </span>
                    <Chevron open={open} />
                  </div>
                  <div
                    className={`tb-card-bodywrap${open ? ' open' : ''}`}
                    aria-hidden={!open}
                  >
                    <div className="tb-card-body">
                      {/* Audit #16: the expanded card used to print
                          `full` and `discover` back to back, and the
                          two repeat the same facts (bazaar: oldest
                          covered market / 61 streets / thousands of
                          shops twice). One text per card now, the
                          richer `full`. The discover strings stay in
                          the data, unused here. */}
                      <p className="tb-card-full">{c.full}</p>
                      {/* Ergin 2026-12-11: homepage Discover section
                          removed; the place card links its Discover
                          page instead, keeping the internal link. */}
                      {['topkapi','hagia-sophia','sultanahmet','basilica-cistern'].includes(a.id) && (
                        <a className="tb-card-discover" href={`/${locale}/discover-istanbul/place/${a.id}`}>
                          {DISCOVER_UI[locale].cardCta}: {c.name}
                        </a>
                      )}
                      {a.wish && <p className="tb-wish">{a.wish[locale]}</p>}
                      {a.options && a.options.length > 0 && (
                        <>
                          {c.expTitle && (
                            <div className="tb-exp">
                              <p className="tb-exp-title">{c.expTitle}</p>
                              <p className="tb-exp-subtitle">{c.expSubtitle}</p>
                              <p className="tb-exp-heading">{c.expHeading}</p>
                              <p className="tb-exp-intro">{c.expIntro}</p>
                              <p className="tb-exp-note">{c.expNote}</p>
                            </div>
                          )}
                          {c.optionsLead && <p className="tb-options-lead">{c.optionsLead}</p>}
                          <p className="tb-ticket-title tb-options-title">{u.optional_add}</p>
                          {c.expChoose && <p className="tb-exp-choose">{c.expChoose}</p>}
                          <div className="tb-ticket-opts">
                            {a.options.map((oid) => {
                              const oa = attractionById(oid)!;
                              const oc = oa.content[locale];
                              const on =
                                oid === 'cistern-carpet'
                                  ? !!selEntry('nakilbent') &&
                                    !!selEntry('nakkas-rug')
                                  : !!selEntry(oid);
                              return (
                                <div key={oid}>
                                  <label className={`tb-ticket-opt${on ? ' on' : ''}`}>
                                    <input
                                      type="checkbox"
                                      checked={on}
                                      disabled={closed}
                                      onChange={() => toggleAddon(oid)}
                                    />
                                    <span className="tb-ticket-name">{oc.name}</span>
                                    <span className="tb-ticket-price">
                                      {u.free_word}
                                      {oa.minutes > 0
                                        ? ` · ${oa.minTime ? u.min_word : u.approx} ${fmtTime(oa.minutes)}`
                                        : ''}
                                    </span>
                                  </label>
                                  <p className="tb-opt-desc">
                                    {oa.addonOnly ? oc.full : oc.short}
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                          {c.expClosing && <p className="tb-exp-closing">{c.expClosing}</p>}
                        </>
                      )}
                      {a.kind === 'ticket' && a.ticket && (
                        <>
                        <p className="tb-ticket-title">{u.choose_ticket_title}</p>
                        <div className="tb-ticket-opts" role="radiogroup" aria-label={c.name}>
                          {(['normal', 'fast'] as TicketKind[]).map((t) => (
                            <label key={t} className={`tb-ticket-opt${choice === t ? ' on' : ''}`}>
                              <input
                                type="radio"
                                name={`tb-ticket-${a.id}`}
                                checked={choice === t}
                                disabled={closed}
                                onChange={() => chooseTicket(a.id, t)}
                              />
                              <span className="tb-ticket-name">
                                {t === 'normal' ? u.ticket_normal : u.ticket_fast}
                              </span>
                              <span className="tb-ticket-price">
                                {fmtMoney('EUR', a.ticket![t])} {u.per_person}
                              </span>
                            </label>
                          ))}
                        </div>
                        <div className="tb-ft">
                          <p className="tb-ft-title">{u.ft_title}</p>
                          <ul>
                            {u.ft_lines.map((l: string, i: number) => (
                              <li key={i}>{l}</li>
                            ))}
                          </ul>
                        </div>
                        </>
                      )}
                      {a.kind === 'request' && <p className="tb-note">{u.night_note}</p>}
                      {a.kind === 'group' && a.id === 'bosphorus' && (
                        <>
                        <p className="tb-ticket-title">{u.yacht_choose}</p>
                        <div className="tb-ticket-opts" role="radiogroup" aria-label={u.yacht_choose}>
                          {(['standard', 'vip'] as const).map((t) => (
                            <label key={t} className={`tb-ticket-opt${yachtChoice() === t ? ' on' : ''}`}>
                              <input
                                type="radio"
                                name="tb-yacht"
                                checked={yachtChoice() === t}
                                onChange={() => chooseYacht(t)}
                              />
                              <span className="tb-ticket-name">
                                {t === 'standard' ? u.yacht_standard : u.yacht_vip}
                              </span>
                              <span className="tb-ticket-price">
                                {fmtMoney('EUR', t === 'vip' ? attractionById('bosphorus-vip')?.groupPrice ?? 0 : a.groupPrice ?? 0)} {u.per_group}
                              </span>
                            </label>
                          ))}
                        </div>
                        <p className="tb-note">{u.group_note}</p>
                        </>
                      )}
                      {a.kind === 'block' && (
                        <div className="tb-food-pkg">
                          <label className={`tb-ticket-opt${foodPkg ? ' on' : ''}`}>
                            <input
                              type="checkbox"
                              checked={foodPkg}
                              onChange={(e) => setFoodPkg(e.target.checked)}
                            />
                            <span className="tb-ticket-name">{u.food_pkg_title}</span>
                            <span className="tb-ticket-price">
                              +{fmtMoney('EUR', FOOD_PACKAGE_EUR)} {u.per_person}
                            </span>
                          </label>
                          <p className="tb-opt-desc">{u.food_pkg_line}</p>
                          {!foodPkg && <p className="tb-opt-desc">{u.food_own_line}</p>}
                        </div>
                      )}
                      {(timeNotice === a.id ||
                        (a.options ?? []).includes(timeNotice ?? '')) && (
                        <p className="tb-hint" role="alert">
                          {u.time_full.replace('{h}', String(duration))}
                        </p>
                      )}
                      {!infoOnly && (added ? (
                        <>
                          <div className="tb-added-row">
                            <span className="tb-added-btn">
                              <CheckIcon /> {u.added_btn}
                            </span>
                            <button type="button" className="tb-remove-btn" onClick={() => remove(a.id)}>
                              {u.remove_btn}
                            </button>
                          </div>
                          {/* Conversational voice layer (2026-12-04):
                              acknowledge the choice just made, with the
                              place's own suggested visit time. */}
                          {a.minutes > 0 && (
                            <p className="tb-voice">
                              {u.voice_added
                                .replace('{name}', c.name)
                                .replace('{time}', fmtTime(a.minutes))}
                            </p>
                          )}
                        </>
                      ) : (
                        <button type="button" className="tb-add-btn" disabled={closed} onClick={() => add(a.id)}>
                          {u.add_btn}
                        </button>
                      ))}
                    </div>
                  </div>
                  {(a.id === 'topkapi' || a.id === 'grand-bazaar') && (
                    <p className="tb-closed-line">
                      {a.id === 'grand-bazaar'
                        ? `${u.free_word} · ${u.closed_sun}`
                        : u.closed_tue}
                    </p>
                  )}
                  {infoOnly && <p className="tb-closed-line">{u.night_res_note}</p>}
                </article>
              );
            })}
          </div>
        </section>

        )}
        {/* ---------- 03 Basket. Stays visible in guide-only mode:
            Ergin 2026-12-11, only places and museums close. ---------- */}
        <section className="tb-sec" id="tb-basket" aria-label={u.s5}>
          <h3 className="tb-sec-title">
            <span className="tb-sec-num">03</span> {u.s5}
          </h3>
          <div className="tb-basket">{renderBasketInner(false)}</div>
        </section>

        {/* ---------- Booking request, map at the bottom ---------- */}
        <section className="tb-sec" id="tb-booking" aria-label={u.s6}>
          <h3 className="tb-sec-title">
            <span className="tb-sec-num">04</span> {u.s6}
          </h3>
          <p className="tb-sec-sub">{u.s6_sub}</p>
          <p className="tb-voice">{u.voice_book}</p>
          <div className="tb-book-grid">
          <div className="tb-form">
            <div className="tb-grid2">
              <div className="tb-field">
                <label htmlFor="tb-name">{u.f_name}</label>
                <input
                  id="tb-name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={u.f_name_ph}
                  required
                  aria-required="true"
                />
              </div>
              <div className="tb-field">
                <label htmlFor="tb-surname">{u.f_surname}</label>
                <input
                  id="tb-surname"
                  autoComplete="family-name"
                  value={surname}
                  onChange={(e) => setSurname(e.target.value)}
                  placeholder={u.f_surname_ph}
                  required
                  aria-required="true"
                />
              </div>
              <div className="tb-field">
                <label htmlFor="tb-email">{u.f_email}</label>
                <input
                  id="tb-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={u.f_email_ph}
                  required
                  aria-required="true"
                />
              </div>
            </div>
            <div className="tb-field">
              <label htmlFor="tb-phone">{u.f_whatsapp}</label>
              <div className="tb-phone-row">
                <select
                  aria-label={ARIA[locale].countryCode}
                  value={dial}
                  onChange={(e) => setDial(e.target.value)}
                >
                  {DIAL_CODES.map((c) => (
                    <option key={`${c.name}-${c.dial}`} value={c.dial}>
                      {countryName(c, locale)} {c.dial}
                    </option>
                  ))}
                </select>
                <input
                  id="tb-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={u.f_whatsapp_ph}
                  required
                  aria-required="true"
                />
              </div>
            </div>
            <div className="tb-field">
              <label htmlFor="tb-req">{u.f_requests}</label>
              <textarea
                id="tb-req"
                rows={3}
                value={requests}
                onChange={(e) => setRequests(e.target.value)}
                placeholder={u.f_requests_ph}
              />
            </div>
            {/* Tour extras (Ergin, 2026-12-04): optional paid add-ons
                as checkbox rows at the bottom of the booking step,
                modelled on Context Travel's "Tour Services". The
                list is data (TOUR_EXTRAS); ticking the hotel extra
                reveals the hotel fields under its row and adds its
                price to every total. */}
            {sel.some((s) => s.id === 'bosphorus' || s.id === 'bosphorus-vip') && (
              <div className="tb-extras" id="tb-yacht-departure">
                <span className="tb-field-label">{u.yacht_departure_title}</span>
                <div className="tb-ticket-opts">
                  <label className={`tb-ticket-opt${plan.yachtDeparture !== 'hotel' ? ' on' : ''}`}>
                    <input type="radio" name="yacht-departure" checked={plan.yachtDeparture !== 'hotel'} onChange={() => setPlan({ yachtDeparture: 'cibali', extras: { ...extras, 'yacht-hotel-pickup': false } })} />
                    <span className="tb-ticket-name">{u.yacht_departure_cibali}</span>
                    <a href={YACHT_DEPARTURE.maps} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>Google Maps</a>
                  </label>
                  <label className={`tb-ticket-opt${plan.yachtDeparture === 'hotel' ? ' on' : ''}`}>
                    <input type="radio" name="yacht-departure" checked={plan.yachtDeparture === 'hotel'} onChange={() => setPlan({ yachtDeparture: 'hotel', extras: { ...extras, 'yacht-hotel-pickup': true } })} />
                    <span className="tb-ticket-name">{u.yacht_departure_hotel}</span>
                  </label>
                </div>
              </div>
            )}
            <div className="tb-extras" id="tb-extras">
              <span className="tb-field-label">{u.extras_title}</span>
              <div className="tb-ticket-opts">
                {TOUR_EXTRAS.filter((ex) => extraApplies(ex, sel)).map((ex) => {
                  const on = !!extras[ex.id];
                  return (
                    <div key={ex.id}>
                      <label className={`tb-ticket-opt${on ? ' on' : ''}`}>
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() =>
                            setExtras((p) => ({ ...p, [ex.id]: !p[ex.id] }))
                          }
                        />
                        <span className="tb-ticket-name">{u[ex.titleKey]}</span>
                        <span className="tb-ticket-price">
                          {ex.id === 'vehicle-transfer' ? `${u.from_word} ` : '+'}
                          {fmtMoney('EUR', ex.price)} {u.per_group}
                        </span>
                      </label>
                      {ex.descKeys.map((k) => (
                        <p className="tb-opt-desc" key={k}>
                          {String(u[k]).replace('{price}', fmtMoney('EUR', ex.price))}
                        </p>
                      ))}
                      {ex.id === 'hotel-pickup' && (hotelOn || carOn) && (
                        <div className="tb-grid2 tb-hotel-fields">
                          <div className="tb-field tb-hotel-search">
                            <label htmlFor="tb-hotel-name">{u.hotel_name_label}</label>
                            <input
                              id="tb-hotel-name"
                              value={hotelName}
                              onChange={(e) => {
                                hotelPicked.current = false;
                                setPlan({
                                  hotelName: e.target.value,
                                  hotelLat: null,
                                  hotelLng: null,
                                });
                              }}
                              onFocus={() => setHotelFocus(true)}
                              onBlur={() =>
                                window.setTimeout(() => setHotelFocus(false), 180)
                              }
                              placeholder={u.hotel_name_ph}
                              autoComplete="off"
                            />
                            {hotelFocus && hotelSug.length > 0 && (
                              <ul className="tb-sug" role="listbox">
                                {hotelSug.map((h, i) => (
                                  <li key={`${h.name}-${i}`}>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        hotelPicked.current = true;
                                        setPlan({
                                          hotelName: h.name,
                                          hotelAddr: h.addr,
                                          hotelLat: h.lat ?? null,
                                          hotelLng: h.lng ?? null,
                                        });
                                        setHotelSug([]);
                                      }}
                                    >
                                      <span className="tb-sug-name">{h.name}</span>
                                      <span className="tb-sug-addr">{h.addr}</span>
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                          <div className="tb-field">
                            <label htmlFor="tb-hotel-addr">{u.hotel_addr_label}</label>
                            <input
                              id="tb-hotel-addr"
                              value={hotelAddr}
                              onChange={(e) => setHotelAddr(e.target.value)}
                              placeholder={u.hotel_addr_ph}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            {basketMap}
            <p className="tb-deposit-line">
              {u.deposit_line
                .replace('{percent}', String(prices.depositPercent))
                .replace(
                  '{amount}',
                  fmtMoney('EUR', Math.round(total * prices.depositPercent) / 100),
                )}
            </p>
            <button
              type="button"
              className="tb-send-btn tb-send-wa"
              onClick={submitWhatsApp}
              disabled={closedConflicts.length > 0 || (sel.length === 0 && !guideOnly && cartItems.length === 0)}
              aria-describedby={
                closedConflicts.length > 0 || (sel.length === 0 && !guideOnly && cartItems.length === 0)
                  ? 'tb-send-disabled-reason'
                  : undefined
              }
            >
              {u.send_wa_btn}
            </button>
            {(closedConflicts.length > 0 ||
              (sel.length === 0 && !guideOnly && cartItems.length === 0)) && (
              <p className="tb-note" id="tb-send-disabled-reason">
                {closedConflicts.length > 0
                  ? SEND_DISABLED_REASON[locale].closed
                  : SEND_DISABLED_REASON[locale].empty}
              </p>
            )}
            {sendState === 'needdate' && (
              <p className="tb-form-err" role="alert">
                {u.need_date}
              </p>
            )}
            {sendState === 'needplaces' && (
              <p className="tb-form-err" role="alert">
                {u.basket_empty}
              </p>
            )}
            {sendState === 'needtime' && (
              <p className="tb-form-err" role="alert">
                {u.need_time}
              </p>
            )}
            {sendState === 'needcontact' && (
              <p className="tb-form-err" role="alert">
                {u.need_contact}
              </p>
            )}
            {sendState === 'needhotel' && (
              <p className="tb-form-err" role="alert">
                {u.need_hotel}
              </p>
            )}
            <p className="tb-note">{u.request_note}</p>
          </div>
          {bookingSummary}
          </div>
        </section>
      </div>
      {basketOpen && (
        <>
          <div className="tb-sheet-backdrop" onClick={() => setBasketOpen(false)} />
          <div className="tb-sheet" role="dialog" aria-modal="true" aria-label={u.s5} data-lenis-prevent>
            <div className="tb-sheet-head">
              <span className="tb-sheet-title">{u.s5}</span>
              <button
                type="button"
                className="tb-sheet-x"
                onClick={() => setBasketOpen(false)}
                aria-label={u.close_btn}
              >
                ×
              </button>
            </div>
            <div className="tb-basket">{renderBasketInner(true)}</div>
          </div>
        </>
      )}
      <div
        className={`tb-cartbar${pulse && scrolled ? ' pulse' : ''}${scrolled && sel.length > 0 ? ' show' : ''}${endVisible ? ' hide-end' : ''}`}
      >
        <svg className="tb-cartbar-icon" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 7h15l-1.5 9h-12z" />
          <path d="M6 7L5 3H2" />
          <circle cx="9" cy="20" r="1.6" />
          <circle cx="17" cy="20" r="1.6" />
        </svg>
        <div className="tb-cartbar-info">
          <b key={total} className="tb-total-pop">{fmtMoney('EUR', total)}</b>
          <span>
            {fmtMoney('EUR', GUIDE_FEES[duration])} {u.guide_fee_word} ·{' '}
            {guideOnly ? u.mode_guide : `${sel.length} ${cartPlaceWord(sel.length)}`} ·{' '}
            {u.time_left_cart.replace('{t}', fmtTime(Math.max(0, remainingMinutes)))}
          </span>
        </div>
        <button
          type="button"
          className={`tb-cartbar-btn${sel.length > 0 ? ' glow' : ''}`}
          onClick={() => {
            // F16 (2026-12-06): on desktop the basket sheet is
            // display:none (globals.css, min-width 1024px), so opening
            // it does nothing visible. Desktop scrolls to the booking
            // section instead, the same plain-scroll pattern the
            // in-basket review button uses; mobile keeps opening
            // the sheet.
            if (window.matchMedia('(min-width: 1024px)').matches) {
              document.getElementById('tb-booking')?.scrollIntoView({ behavior: 'smooth' });
            } else {
              setBasketOpen(true);
            }
          }}
        >
          {u.review_btn}
        </button>
      </div>
    </div>
  );
}
