'use client';

import { useMemo, useRef, useState, useEffect, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import type { Locale } from '@/data/tours';
import {
  ATTRACTIONS,
  BUILDER_UI,
  GUIDE_FEES,
  HOTEL_FEE,
  START_POINT,
  attractionById,
  type TicketKind,
} from '@/data/builder';
import { fmtMoney } from '@/lib/cart';
import Flag from './Flag';
import FooterMeetingCard from './FooterMeetingCard';
import { MEETING_DEFAULT, UI as TOURS_UI } from '@/data/tours';

const BuilderMap = dynamic(() => import('./BuilderMap'), {
  ssr: false,
  loading: () => <div className="tb-map tb-map-loading" aria-hidden="true" />,
});

// Guest country dial codes — same list as the booking page (default +90).
const DIAL_CODES: { name: string; dial: string }[] = [
  { name: 'Turkey', dial: '+90' }, { name: 'Germany', dial: '+49' },
  { name: 'United Kingdom', dial: '+44' }, { name: 'United States', dial: '+1' },
  { name: 'China', dial: '+86' }, { name: 'France', dial: '+33' },
  { name: 'Spain', dial: '+34' }, { name: 'Italy', dial: '+39' },
  { name: 'Netherlands', dial: '+31' }, { name: 'Russia', dial: '+7' },
  { name: 'Greece', dial: '+30' }, { name: 'Austria', dial: '+43' },
  { name: 'Switzerland', dial: '+41' }, { name: 'Belgium', dial: '+32' },
  { name: 'Poland', dial: '+48' }, { name: 'Romania', dial: '+40' },
  { name: 'Bulgaria', dial: '+359' }, { name: 'Ukraine', dial: '+380' },
  { name: 'Czechia', dial: '+420' }, { name: 'Hungary', dial: '+36' },
  { name: 'Portugal', dial: '+351' }, { name: 'Ireland', dial: '+353' },
  { name: 'Denmark', dial: '+45' }, { name: 'Sweden', dial: '+46' },
  { name: 'Norway', dial: '+47' }, { name: 'Finland', dial: '+358' },
  { name: 'Canada', dial: '+1' }, { name: 'Mexico', dial: '+52' },
  { name: 'Brazil', dial: '+55' }, { name: 'Argentina', dial: '+54' },
  { name: 'Chile', dial: '+56' }, { name: 'Colombia', dial: '+57' },
  { name: 'Australia', dial: '+61' }, { name: 'New Zealand', dial: '+64' },
  { name: 'Japan', dial: '+81' }, { name: 'South Korea', dial: '+82' },
  { name: 'India', dial: '+91' }, { name: 'Pakistan', dial: '+92' },
  { name: 'Indonesia', dial: '+62' }, { name: 'Malaysia', dial: '+60' },
  { name: 'Singapore', dial: '+65' }, { name: 'Thailand', dial: '+66' },
  { name: 'Vietnam', dial: '+84' }, { name: 'Philippines', dial: '+63' },
  { name: 'Israel', dial: '+972' }, { name: 'UAE', dial: '+971' },
  { name: 'Saudi Arabia', dial: '+966' }, { name: 'Qatar', dial: '+974' },
  { name: 'Kuwait', dial: '+965' }, { name: 'Bahrain', dial: '+973' },
  { name: 'Oman', dial: '+968' }, { name: 'Jordan', dial: '+962' },
  { name: 'Lebanon', dial: '+961' }, { name: 'Iraq', dial: '+964' },
  { name: 'Egypt', dial: '+20' }, { name: 'Morocco', dial: '+212' },
  { name: 'Algeria', dial: '+213' }, { name: 'Tunisia', dial: '+216' },
  { name: 'Libya', dial: '+218' }, { name: 'South Africa', dial: '+27' },
  { name: 'Azerbaijan', dial: '+994' }, { name: 'Georgia', dial: '+995' },
  { name: 'Kazakhstan', dial: '+7' }, { name: 'Uzbekistan', dial: '+998' },
  { name: 'Iran', dial: '+98' },
];

// Guide languages match the six site locales. Russian and French
// tours are led by a guide personally chosen by Ergin Karakoyun
// (see lang_guides_note in data/builder.ts).
type GuideLang = Locale | 'fr';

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

// Shared empty stop list for the meeting step's location-only map:
// a stable reference, so that map does not redraw on every render.
const NO_STOPS: { id: string; name: string; lat: number; lng: number; closed?: boolean }[] = [];

interface Sel {
  id: string;
  ticket?: TicketKind;
}

interface HotelSuggestion {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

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

export default function TourBuilder({ locale }: { locale: Locale }) {
  const u = BUILDER_UI[locale];
  const [duration, setDuration] = useState<3 | 6>(3);
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('9.00');
  const [guests, setGuests] = useState(2);
  const [lang, setLang] = useState<GuideLang>(locale);
  const [meeting, setMeeting] = useState<'guide' | 'hotel'>('guide');
  const [hotelName, setHotelName] = useState('');
  const [hotelAddr, setHotelAddr] = useState('');
  const [hotelCoords, setHotelCoords] = useState<{ lat: number; lng: number } | null>(null);
  // The guest can also pin the hotel directly on either map; the pin
  // wins over the geocoded address as the route's start point.
  const [hotelPin, setHotelPin] = useState<{ lat: number; lng: number } | null>(null);
  const [picking, setPicking] = useState(false);
  const [basketOpen, setBasketOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<HotelSuggestion[]>([]);
  const [sugOpen, setSugOpen] = useState(false);
  const sugTimer = useRef<number | null>(null);
  // Sequence guard for the pin's reverse-geocode lookup: typing, picking
  // a suggestion, or dropping a newer pin invalidates an in-flight one.
  const pinSeq = useRef(0);
  const [routeInfo, setRouteInfo] = useState<{ minutes: number; meters: number } | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [pending, setPending] = useState<Record<string, TicketKind>>({});
  const [hint, setHint] = useState<string | null>(null);
  const [sel, setSel] = useState<Sel[]>([]);
  const [name, setName] = useState('');
  const [dial, setDial] = useState('+90');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [requests, setRequests] = useState('');
  const [sendState, setSendState] = useState<'idle' | 'sending' | 'sent' | 'error' | 'need' | 'needtime'>('idle');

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

  // Hotel autocomplete via the free Photon geocoder (photon.komoot.io,
  // tested live): hotels only (osm_tag=tourism:hotel), biased to an
  // Istanbul bounding box, debounced. Picking a suggestion fills the
  // address and stores the coordinates, so the map starts at the hotel.
  // Any failure simply leaves manual text entry — nothing breaks.
  function onHotelNameChange(v: string) {
    pinSeq.current++;
    setHotelName(v);
    setHotelCoords(null);
    if (sugTimer.current) window.clearTimeout(sugTimer.current);
    const q = v.trim();
    if (q.length < 3) {
      setSuggestions([]);
      setSugOpen(false);
      return;
    }
    sugTimer.current = window.setTimeout(async () => {
      try {
        const res = await fetch(
          `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&osm_tag=tourism:hotel&bbox=28.70,40.90,29.40,41.30&limit=6`,
        );
        if (!res.ok) throw new Error(`photon ${res.status}`);
        const data = await res.json();
        const list: HotelSuggestion[] = (data.features || [])
          .map((f: any) => {
            const p = f.properties || {};
            const streetLine = [p.street, p.housenumber].filter(Boolean).join(' ');
            const cityLine = [p.postcode, p.city].filter(Boolean).join(' ');
            const address = [streetLine, p.district, cityLine].filter(Boolean).join(', ');
            const coords = f.geometry?.coordinates;
            return {
              name: p.name || '',
              address,
              lat: coords ? coords[1] : NaN,
              lng: coords ? coords[0] : NaN,
            };
          })
          .filter(
            (s: HotelSuggestion) => s.name && Number.isFinite(s.lat) && Number.isFinite(s.lng),
          );
        setSuggestions(list);
        setSugOpen(list.length > 0);
      } catch {
        setSuggestions([]);
        setSugOpen(false);
      }
    }, 300);
  }

  function pickSuggestion(s: HotelSuggestion) {
    pinSeq.current++;
    setHotelName(s.name);
    if (s.address) setHotelAddr(s.address);
    setHotelCoords({ lat: s.lat, lng: s.lng });
    setHotelPin(null);
    setSugOpen(false);
  }

  // Dropping the hotel pin on a map (Ergin, 2026-11-30): the fields
  // above must reflect the pin at once — before this fix they kept
  // showing the placeholder, so the guest saw a pin but an unchanged
  // form. The pin state is written immediately (pinned label + the
  // pin's Maps link as the address), then a Photon reverse lookup
  // upgrades both fields with the real place/street name and address
  // when it answers. Any failure leaves the pinned state in place.
  function applyPin(p: { lat: number; lng: number }) {
    setHotelPin(p);
    setPicking(false);
    const seq = ++pinSeq.current;
    const mapsLink = `https://maps.google.com/?q=${p.lat.toFixed(6)},${p.lng.toFixed(6)}`;
    setHotelName(u.pin_on_map);
    setHotelAddr(mapsLink);
    (async () => {
      try {
        const res = await fetch(
          `https://photon.komoot.io/reverse?lat=${p.lat}&lon=${p.lng}`,
        );
        if (!res.ok) throw new Error(`photon ${res.status}`);
        const data = await res.json();
        if (pinSeq.current !== seq) return; // superseded by newer input
        const f = (data.features || [])[0];
        if (!f) return;
        const pr = f.properties || {};
        const streetLine = [pr.street, pr.housenumber].filter(Boolean).join(' ');
        const cityLine = [pr.postcode, pr.city].filter(Boolean).join(' ');
        const address = [streetLine, pr.district, cityLine]
          .filter(Boolean)
          .join(', ');
        if (address) setHotelAddr(address);
        if (pr.name || streetLine) setHotelName(pr.name || streetLine);
      } catch {
        // The fields already show the pinned state — nothing breaks.
      }
    })();
  }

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

  // Cart bar plural (2026-12-04): exactly 1 place uses the singular
  // form, reusing the same place_one/place_many data as the voice
  // read-back above. TR and ZH keep places_word: their one/many
  // forms are identical, so the current "1 mekân" / "1 个景点" is
  // already correct. Zero keeps the plural ("0 places", "0 lieux").
  const cartPlaceWord = (n: number) =>
    n === 1 && u.place_one !== u.place_many ? placeWord(1) : u.places_word;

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
  }, [sel, duration, meeting]);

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
    if (selEntry(id)) setSel((prev) => prev.filter((x) => x.id !== id));
    else setSel((prev) => [...prev, { id }]);
  };
  const ticketChoice = (id: string): TicketKind | undefined =>
    selEntry(id)?.ticket ?? pending[id];

  function chooseTicket(id: string, t: TicketKind) {
    setHint(null);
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
    if (a.kind === 'ticket' && !ticketChoice(id)) {
      setOpenId(id);
      setHint(id);
      return;
    }
    withCardAnchor(id, () =>
      setSel((prev) => [
        ...prev,
        { id, ticket: a.kind === 'ticket' ? ticketChoice(id) : undefined },
      ]),
    );
  }

  function remove(id: string) {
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

  const lines = useMemo(() => {
    return sel.map((s) => {
      const a = attractionById(s.id)!;
      let amount: number | null = null;
      if (a.kind === 'ticket' && a.ticket && s.ticket) amount = a.ticket[s.ticket] * guests;
      if (a.kind === 'group' && a.groupPrice) amount = a.groupPrice;
      if (a.kind === 'free') amount = 0;
      return { sel: s, a, amount };
    });
  }, [sel, guests]);

  const ticketsTotal = lines.reduce((sum, l) => sum + (l.amount ?? 0), 0);
  // The basket's TOTAL TICKETS FEE row counts ticketed places only;
  // the yacht's per-group price is not a ticket.
  const ticketsFeeTotal = lines.reduce(
    (sum, l) => sum + (l.a.kind === 'ticket' ? l.amount ?? 0 : 0),
    0,
  );
  const hotelFee = meeting === 'hotel' ? HOTEL_FEE : 0;
  const total = GUIDE_FEES[duration] + hotelFee + ticketsTotal;
  const visitMinutes = lines.reduce(
    (sum, l) => sum + (l.a.countsToTime ? l.a.minutes : 0),
    0,
  );
  // Walking time comes from the live OSRM route (reported by the map);
  // when no route is available it simply adds nothing.
  const walkMinutes = routeInfo?.minutes ?? null;
  const totalMinutes = visitMinutes + (walkMinutes ?? 0);
  const overTime = totalMinutes > duration * 60;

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
  const visibleAttractions = ATTRACTIONS.filter((a) => !a.addonOnly);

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
  // The Bosphorus yachts (kind 'group') are not walking stops: they
  // stay out of the route polyline and the walking-time calculation
  // entirely, and reach the map only as unnumbered boat markers. Their
  // visit duration still counts in the basket totals (countsToTime).
  const routeStops = useMemo(
    () => mapStops.filter((s) => attractionById(s.id)?.kind !== 'group'),
    [mapStops],
  );
  const boatStops = useMemo(
    () => mapStops.filter((s) => attractionById(s.id)?.kind === 'group'),
    [mapStops],
  );
  // The itinerary attractions are always pinned on the map (the night
  // tour and the yachts have no fixed stop, so they are not pinned);
  // closed-day attractions keep their pin, dimmed (Ergin, 2026-11-30).
  const mapAllStops = useMemo(
    () =>
      ATTRACTIONS.filter(
        (a) => (a.kind === 'ticket' || a.kind === 'free') && !a.addonOnly,
      ).map((a) => ({
        id: a.id,
        // Map pins use the short label when one exists (audit #6):
        // the full Hippodrome name wrapped over three lines and
        // covered its own pin.
        name: a.content[locale].pin ?? a.content[locale].name,
        lat: a.lat,
        lng: a.lng,
        closed: isClosedDay(a),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale, tourDay],
  );
  const effHotel = hotelPin ?? hotelCoords;
  const mapStart =
    meeting === 'hotel' && effHotel ? effHotel : START_POINT;

  // One-line live summary under the map: the Sultanahmet walking fact
  // before any selection, then the stop count, plus the OSRM walking
  // distance/time once the route covers 2+ stops.
  const mapSummary = (() => {
    const n = mapStops.length;
    if (n === 0) return u.map_fact;
    const stopsText =
      n === 1 ? u.map_stop_1 : u.map_stops_n.replace('{n}', String(n));
    if (n >= 2 && routeInfo) {
      const dist =
        routeInfo.meters >= 1000
          ? `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(routeInfo.meters / 1000)} km`
          : `${Math.round(routeInfo.meters)} m`;
      return `${stopsText} · ${dist} · ${fmtTime(routeInfo.minutes)} ${u.map_onfoot}`;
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
      <p className="tb-sec-sub">{u.s4_sub}</p>
      <BuilderMap
        stops={routeStops}
        boatStops={boatStops}
        allStops={mapAllStops}
        start={mapStart}
        startLabel={
          meeting === 'hotel'
            ? hotelName || u.map_start_hotel
            : u.map_start_fs
        }
        hotelStart={meeting === 'hotel' && !!effHotel}
        onRoute={setRouteInfo}
        onFocus={focusAttraction}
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
    if (a.kind === 'request') return u.request_word;
    return u.free_word;
  }

  async function submit() {
    if (sendState === 'sending') return;
    if (closedConflicts.length > 0) {
      document
        .getElementById('tb-closed-guard')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (!startTime) {
      setSendState('needtime');
      return;
    }
    const fullPhone = phone.trim()
      ? `${dial} ${phone.trim().replace(/^0+/, '')}`
      : '';
    if (!name.trim() || (!email.trim() && !fullPhone)) {
      setSendState('need');
      return;
    }
    setSendState('sending');
    const L: string[] = ['NEW TOUR BUILDER REQUEST: BYZIST website', ''];
    L.push(`Tour duration: ${duration} hours (private guide ${fmtMoney('EUR', GUIDE_FEES[duration])} / group)`);
    L.push(`Date: ${date || '-'}`);
    L.push(`Start time: ${startTime}`);
    L.push(`Guests: ${guests}`);
    L.push(`Guide language: ${LANGS.find((l) => l.code === lang)?.en || 'English'}`);
    if (meeting === 'hotel') {
      L.push(`Meeting point: guest's hotel (+${fmtMoney('EUR', HOTEL_FEE)} / group)`);
      L.push(`Hotel: ${hotelName || '-'}`);
      L.push(`Hotel address: ${hotelAddr || '-'}`);
      if (hotelPin)
        L.push(
          `Hotel pin: https://maps.google.com/?q=${hotelPin.lat.toFixed(6)},${hotelPin.lng.toFixed(6)}`,
        );
    } else {
      L.push('Meeting point: In front of Four Seasons Hotel Istanbul at Sultanahmet (free)');
    }
    L.push('', 'Itinerary:');
    if (lines.length === 0) L.push('(no attractions selected)');
    lines.forEach((l, i) => {
      const en = l.a.content.en;
      if (l.a.kind === 'ticket' && l.sel.ticket) {
        L.push(
          `${i + 1}. ${en.name}, ${l.sel.ticket === 'fast' ? 'Fast-Track' : 'Normal'} ticket × ${guests} guests, ${fmtMoney('EUR', l.amount ?? 0)}`,
        );
      } else if (l.a.kind === 'group') {
        L.push(`${i + 1}. ${en.name}, ${fmtMoney('EUR', l.amount ?? 0)} / group`);
      } else if (l.a.kind === 'request') {
        L.push(`${i + 1}. ${en.name}, PRICE ON REQUEST (seasonal evening programme)`);
      } else {
        L.push(`${i + 1}. ${en.name}, Free`);
      }
    });
    L.push('', `Estimated total: ${fmtMoney('EUR', total)}`);
    L.push(`Total attraction visit time: ${visitMinutes} min (queues and security additional)`);
    if (walkMinutes !== null) {
      L.push(`Estimated walking time (live route): ${walkMinutes} min`);
      L.push(`Total time needed: ${totalMinutes} min`);
    }
    L.push('', `Name: ${name.trim()}`);
    if (fullPhone) L.push(`WhatsApp: ${fullPhone}`);
    if (email.trim()) L.push(`Email: ${email.trim()}`);
    if (requests.trim()) L.push('', `Special requests:`, requests.trim());
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          reach: email.trim() || fullPhone,
          message: L.join('\n'),
        }),
      });
      const data = await res.json().catch(() => ({}));
      setSendState(res.ok && data?.ok ? 'sent' : 'error');
    } catch {
      setSendState('error');
    }
  }

  // Basket panel contents — one implementation, two homes: the
  // section panel (desktop sidebar / mobile flow) and the mobile
  // basket sheet that opens from the sticky bottom bar. Same state
  // and handlers, so both always show the same basket.
  const renderBasketInner = (inSheet: boolean, extras?: ReactNode) => (
    <>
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
            {sel.length > 0 && visitMinutes > 0 && (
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
              <div className="tb-line tb-line-attraction" key={l.a.id}>
                <span className="tb-line-name">
                  {l.a.content[locale].name}
                  {l.a.kind === 'ticket' && l.sel.ticket && (
                    <span className="tb-line-detail">
                      <select
                        className="tb-line-select"
                        value={l.sel.ticket}
                        onChange={(e) => chooseTicket(l.a.id, e.target.value as TicketKind)}
                        aria-label={l.a.content[locale].name}
                      >
                        <option value="normal">{u.ticket_normal}</option>
                        <option value="fast">{u.ticket_fast}</option>
                      </select>
                      {' · '}
                      {guests}{' '}
                      {guests === 1 ? u.guest_one : u.guest_many}
                      {' · '}
                      {u.approx} {fmtTime(l.a.minutes)}
                    </span>
                  )}
                  {l.a.kind === 'group' && (
                    <span className="tb-line-detail">
                      {fmtMoney('EUR', l.a.groupPrice ?? 0)} {u.per_group}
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
                </span>
                <span className="tb-line-right">
                  <span className="tb-line-amt">
                    {l.amount === null ? u.request_word : fmtMoney('EUR', l.amount)}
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
            ))}
            <div className="tb-line">
              <span>{u.tickets_total_label}</span>
              <span className="tb-line-amt">{fmtMoney('EUR', ticketsFeeTotal)}</span>
            </div>
            {meeting === 'hotel' && (
              <div className="tb-line">
                <span>{u.hotel_line}</span>
                <span className="tb-line-amt">{fmtMoney('EUR', HOTEL_FEE)}</span>
              </div>
            )}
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
            {extras}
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
      {sel.length > 0 && visitMinutes > 0 && (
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
        <span className="tb-sum-label">{u.s2}</span>
        <span className="tb-sum-val">
          {meeting === 'hotel' ? u.meet_hotel_title : u.meet_guide_title}
          {meeting === 'hotel' && hotelName && (
            <span className="tb-line-detail">{hotelName}</span>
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
        <div className="tb-line tb-line-attraction" key={l.a.id}>
          <span className="tb-line-name">
            {l.a.content[locale].name}
            {l.a.kind === 'ticket' && l.sel.ticket && (
              <span className="tb-line-detail">
                {l.sel.ticket === 'fast' ? u.ticket_fast : u.ticket_normal}
                {' · '}
                {guests} {guests === 1 ? u.guest_one : u.guest_many}
                {' · '}
                {u.approx} {fmtTime(l.a.minutes)}
              </span>
            )}
            {l.a.kind === 'group' && (
              <span className="tb-line-detail">
                {fmtMoney('EUR', l.a.groupPrice ?? 0)} {u.per_group}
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
          </span>
          <span className="tb-line-amt">
            {l.amount === null ? u.request_word : fmtMoney('EUR', l.amount)}
          </span>
        </div>
      ))}
      <div className="tb-line">
        <span>{u.tickets_total_label}</span>
        <span className="tb-line-amt">{fmtMoney('EUR', ticketsFeeTotal)}</span>
      </div>
      {meeting === 'hotel' && (
        <div className="tb-line">
          <span>{u.hotel_line}</span>
          <span className="tb-line-amt">{fmtMoney('EUR', HOTEL_FEE)}</span>
        </div>
      )}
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
    </aside>
  );

  return (
    <div className="tb" id="builder">
      {/* ---------- Builder header ---------- */}
      <div className="tb-head">
        <div className="wrap">
          <h2 className="tb-hero-title">{u.hero_title}</h2>
          {u.hero_sub && <p className="tb-hero-sub">{u.hero_sub}</p>}
          {/* Conversational voice layer (2026-12-04): Ergin speaks
              first, framing how the builder works. Standing text
              only, no chat widget, no fake presence. */}
          {u.voice_intro && <p className="tb-voice tb-voice-intro">{u.voice_intro}</p>}
        </div>
      </div>

      <div className="wrap">
        {/* ---------- 01 Step 1: How much time do you have ---------- */}
        <section className="tb-sec" aria-label={u.time_q}>
          <h3 className="tb-sec-title">
            <span className="tb-sec-num">01</span> {u.time_q}
          </h3>
          <p className="tb-sec-sub">{u.time_sub}</p>
          <p className="tb-voice">{u.voice_time}</p>
          <div className="tb-panel">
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
                    {u.max_word} {h} {u.hours_word}
                  </span>
                  <span className="tb-duration-price">{fmtMoney('EUR', GUIDE_FEES[h])}</span>
                  <span className="tb-duration-upto">{u.dur_upto}</span>
                </button>
              ))}
            </div>
            <p className="tb-fee-disclaimer">{u.fee_disclaimer}</p>
          </div>
        </section>

        {/* ---------- 02 Step 2: How many guests ---------- */}
        <section className="tb-sec" aria-label={u.guests_label}>
          <h3 className="tb-sec-title">
            <span className="tb-sec-num">02</span> {u.guests_label}
          </h3>
          <p className="tb-voice">{u.voice_guests}</p>
          <div className="tb-panel">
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
        </section>

        {/* ---------- 03 Step 3: Meeting point (location map only:
            the itinerary route map lives in the basket, step 05) ---------- */}
        <section className="tb-sec" id="tb-meeting" aria-label={u.s2}>
          <h3 className="tb-sec-title">
            <span className="tb-sec-num">03</span> {u.s2}
          </h3>
          <p className="tb-voice">{u.voice_meet}</p>
          <div className="tb-grid2">
            <button
              type="button"
              className={`tb-meet-card${meeting === 'guide' ? ' on' : ''}`}
              onClick={() => setMeeting('guide')}
              aria-pressed={meeting === 'guide'}
            >
              <span className="tb-meet-badge">{u.free_badge}</span>
              <span className="tb-meet-title">{u.meet_guide_title}</span>
              <span className="tb-meet-desc">
                <span className="tb-meet-line">{u.meet_guide_desc}</span>
                <span className="tb-meet-line">{u.meet_guide_line2}</span>
              </span>
            </button>
            <button
              type="button"
              className={`tb-meet-card${meeting === 'hotel' ? ' on' : ''}`}
              onClick={() => setMeeting('hotel')}
              aria-pressed={meeting === 'hotel'}
            >
              <span className="tb-meet-badge gold">+{fmtMoney('EUR', HOTEL_FEE)}</span>
              <span className="tb-meet-title">{u.meet_hotel_title}</span>
              <span className="tb-meet-desc">
                <span className="tb-meet-line">{u.hotel_line1}</span>
                <span className="tb-meet-line">{u.hotel_cost_line}</span>
                <span className="tb-meet-line">{u.hotel_transport_line}</span>
                <span className="tb-meet-line tb-meet-fee">{u.hotel_fee_line}</span>
              </span>
            </button>
          </div>
          {meeting === 'hotel' && (
            <div className="tb-grid2 tb-hotel-fields">
              <div className="tb-field">
                <label htmlFor="tb-hotel-name">{u.hotel_name_label}</label>
                <div className="tb-hotel-search">
                  <input
                    id="tb-hotel-name"
                    value={hotelName}
                    onChange={(e) => onHotelNameChange(e.target.value)}
                    onFocus={() => suggestions.length > 0 && setSugOpen(true)}
                    onBlur={() => window.setTimeout(() => setSugOpen(false), 150)}
                    placeholder={u.hotel_name_ph}
                    autoComplete="off"
                    role="combobox"
                    aria-expanded={sugOpen}
                    aria-controls="tb-hotel-sug"
                  />
                  {sugOpen && suggestions.length > 0 && (
                    <ul className="tb-sug" id="tb-hotel-sug" role="listbox">
                      {suggestions.map((s, i) => (
                        <li key={`${s.name}-${i}`} role="option" aria-selected="false">
                          <button
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              pickSuggestion(s);
                            }}
                          >
                            <span className="tb-sug-name">{s.name}</span>
                            {s.address && <span className="tb-sug-addr">{s.address}</span>}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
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
          <div className="tb-hotel-map">
            <BuilderMap
              stops={NO_STOPS}
              boatStops={NO_STOPS}
              allStops={NO_STOPS}
              start={mapStart}
              startLabel={
                meeting === 'hotel'
                  ? hotelName || u.map_start_hotel
                  : u.map_start_fs
              }
              hotelStart={meeting === 'hotel' && !!effHotel}
              picking={picking && meeting === 'hotel'}
              onPick={applyPin}
            />
          </div>
          {meeting === 'hotel' && (
            <button
              type="button"
              className={`tb-pick-btn${picking ? ' on' : ''}`}
              onClick={() => setPicking((v) => !v)}
            >
              {picking ? u.pin_tap_hint : hotelPin ? u.hotel_pinned : u.set_hotel_map}
            </button>
          )}
          {meeting === 'guide' && (
            <div className="tb-meeting-card">
              <FooterMeetingCard
                locale={locale}
                address={MEETING_DEFAULT[locale]}
                meetingNote={TOURS_UI[locale].meeting}
                label={TOURS_UI[locale].meeting_label}
              />
            </div>
          )}
        </section>

        {/* ---------- 04 Step 4: Add places you want to visit ---------- */}
        <section className="tb-sec" id="itinerary" aria-label={u.s3}>
          <h3 className="tb-sec-title">
            <span className="tb-sec-num">04</span> {u.s3}
          </h3>
          <p className="tb-sec-sub">{u.s3_sub}</p>
          <p className="tb-voice">{u.voice_places}</p>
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
                <article className={`tb-card${open ? ' open' : ''}${added ? ' added' : ''}${closed ? ' closed' : ''}`} key={a.id} id={`tb-card-${a.id}`}>
                  <button
                    type="button"
                    className="tb-card-head"
                    onClick={() => setOpenId(open ? null : a.id)}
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
                      <span className="tb-card-name">{c.name}</span>
                      <span className="tb-card-short">{c.short}</span>
                      <span className="tb-card-meta">
                        {a.kind !== 'request' && (
                          <span className="tb-meta-time">
                            <ClockIcon /> {u.approx} {fmtTime(a.minutes)}
                          </span>
                        )}
                        {a.id !== 'grand-bazaar' && (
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
                      </span>
                    </span>
                    <Chevron open={open} />
                  </button>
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
                      {a.kind === 'group' && <p className="tb-note">{u.group_note}</p>}
                      {hint === a.id && (
                        <p className="tb-hint" role="alert">
                          {u.choose_ticket}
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

        {/* ---------- 05 Step 5: Basket, with the tour map inside ---------- */}
        <section className="tb-sec" id="tb-basket" aria-label={u.s5}>
          <h3 className="tb-sec-title">
            <span className="tb-sec-num">05</span> {u.s5}
          </h3>
          <div className="tb-basket">{renderBasketInner(false, basketMap)}</div>

        </section>

        {/* ---------- 06 Booking request ---------- */}
        <section className="tb-sec" id="tb-booking" aria-label={u.s6}>
          <h3 className="tb-sec-title">
            <span className="tb-sec-num">06</span> {u.s6}
          </h3>
          <p className="tb-sec-sub">{u.s6_sub}</p>
          <p className="tb-voice">{u.voice_book}</p>
          <div className="tb-book-grid">
          <div className="tb-form">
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
                />
                <span className={`tb-date-text${date ? ' set' : ''}`} aria-hidden="true">
                  {date ? dateText : u.date_hint}
                </span>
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
            <div className="tb-field">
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
            <div className="tb-grid2">
              <div className="tb-field">
                <label htmlFor="tb-name">{u.f_name}</label>
                <input
                  id="tb-name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={u.f_name_ph}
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
                />
              </div>
            </div>
            <div className="tb-field">
              <label htmlFor="tb-phone">{u.f_whatsapp}</label>
              <div className="tb-phone-row">
                <select
                  aria-label="Country code"
                  value={dial}
                  onChange={(e) => setDial(e.target.value)}
                >
                  {DIAL_CODES.map((c) => (
                    <option key={`${c.name}-${c.dial}`} value={c.dial}>
                      {c.name} {c.dial}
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
            <button
              type="button"
              className="tb-send-btn"
              onClick={submit}
              disabled={sendState === 'sending' || closedConflicts.length > 0}
            >
              {sendState === 'sending' ? u.sending : u.send_btn}
            </button>
            {sendState === 'sent' && (
              <p className="tb-form-ok" role="status">
                {u.sent_msg}
              </p>
            )}
            {sendState === 'error' && (
              <p className="tb-form-err" role="alert">
                {u.error_msg}
              </p>
            )}
            {sendState === 'need' && (
              <p className="tb-form-err" role="alert">
                {u.need_contact}
              </p>
            )}
            {sendState === 'needtime' && (
              <p className="tb-form-err" role="alert">
                {u.need_time}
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
            {sel.length} {cartPlaceWord(sel.length)} · {fmtTime(totalMinutes)}
          </span>
        </div>
        <button
          type="button"
          className={`tb-cartbar-btn${sel.length > 0 ? ' glow' : ''}`}
          onClick={() => setBasketOpen(true)}
        >
          {u.review_btn}
        </button>
      </div>
    </div>
  );
}
