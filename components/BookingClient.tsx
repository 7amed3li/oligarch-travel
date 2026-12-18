'use client';
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useCart } from './CartProvider';
import { cartTotals, convertTo, displayTotals, fmtComponentsDisp, fmtMoney, fmtMoneyD, lineComponents, ticketPerPersonDisplay } from '@/lib/cart';
import type { PriceConfig } from '@/lib/prices';
import { TOURS, type Locale } from '@/data/tours';
import {
  BUILDER_UI,
  FOOD_PACKAGE_EUR,
  FOOD_TOUR_ID,
  GUIDE_FEES,
  START_POINT,
  TOUR_EXTRAS,
  extraApplies,
  builderTotals,
} from '@/data/builder';
import {
  fetchWalkingRoute,
  fmtDistance,
  planRemainingMinutes,
  planRoutePoints,
} from '@/lib/route';
import { invalidContactField, sendBookingEmailCopy } from '@/lib/contact';
import { isRouteTour } from '@/lib/routePricing';

// Guest country dial codes — most guests are outside Turkey (Hamed, 2026-11-21).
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

export default function BookingClient({
  locale,
  u,
  prices,
  byId,
}: {
  locale: Locale;
  u: any;
  prices: PriceConfig;
  byId: Record<string, import('@/lib/prices').TourPrice>;
}) {
  const { items: rawItems, remove, update, clear, meta, plan, setPlan, clearPlan } = useCart();
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [contactError, setContactError] = useState(false);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState(() => DIAL_CODES.find((c) => c.dial === ({ de: '+49', fr: '+33', ru: '+7', zh: '+86' } as Record<string, string>)[locale]) || DIAL_CODES[0]);
  const [ccOpen, setCcOpen] = useState(false);
  const [ccQuery, setCcQuery] = useState('');
  const ccRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ccRef.current && !ccRef.current.contains(e.target as Node)) setCcOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  // Drop lines whose tour no longer exists (stale carts from older
  // versions). The food tour is never a fixed-cart line (Ergin,
  // 2026-12-05): it lives in the plan as a block, so a stale line
  // for it is dropped here too and can never double up.
  const items = rawItems.filter(
    (it) =>
      it.tourId !== FOOD_TOUR_ID &&
      !isRouteTour(it.tourId) &&
      byId[it.tourId] &&
      TOURS[it.tourId],
  );

  const totals = useMemo(
    () => cartTotals(items, byId, prices.depositPercent),
    [items, byId, prices.depositPercent],
  );
  const currencies = Object.keys(totals);

  // One basket (Ergin, 2026-12-05): the builder day plan rides in
  // the same basket. It is priced by the shared builder helpers in
  // EUR and shown as its own card above the fixed-tour items; both
  // send actions below carry the ENTIRE basket.
  const bu = BUILDER_UI[locale];
  // Plan summary plural (2026-12-05): Russian needs the few form
  // at 2/3/4 ("2 места"); the same Intl.PluralRules logic as the
  // builder's placeWord. Other locales keep the old one/many rule.
  const planPlaceWord = (n: number) => {
    if (locale === 'ru') {
      const form = new Intl.PluralRules(locale).select(n);
      if (form === 'one') return bu.place_one;
      if (form === 'few') return bu.place_few;
      return bu.place_many;
    }
    return n === 1 && bu.place_one !== bu.place_many ? bu.place_one : bu.places_word;
  };
  const planActive = plan.sel.length > 0 || !!plan.guideOnly;
  const planGuests = Math.min(8, Math.max(1, meta.people));
  const pt = useMemo(
    () => builderTotals(plan.guideOnly ? [] : plan.sel, plan.duration, plan.extras, plan.foodPkg, planGuests),
    [plan, planGuests],
  );
  const planHotel = TOUR_EXTRAS.find((e) => e.id === 'hotel-pickup');
  const planHotelOn = !!plan.extras['hotel-pickup'];
  const planCarOn = !!plan.extras['vehicle-transfer'];
  const planCarOnly = planCarOn && !planHotelOn;
  // Walking time and distance for the plan come from the SAME
  // shared route helper the builder uses (Ergin, 2026-12-05), so
  // the remaining time shown here always equals the builder's for
  // the same plan. Before, this page subtracted the visits only
  // and the two surfaces could disagree.
  // Keyed to the selection, cleared the moment it changes: the
  // previous plan's numbers must never show for the new one
  // (live test, 2026-12-11).
  const [planRouteState, setPlanRouteState] = useState<{
    key: string;
    info: { minutes: number; meters: number } | null;
  } | null>(null);
  const planSelKey = [
    plan.sel.map((s) => s.id).join(','),
    planHotelOn ? 'hotel' : '',
    planCarOn ? 'car' : '',
  ].join('|');
  const planRoute =
    planRouteState && planRouteState.key === planSelKey
      ? planRouteState.info
      : null;
  useEffect(() => {
    let live = true;
    const pts = planRoutePoints(plan.sel);
    if (pts.length < 2) {
      setPlanRouteState({ key: planSelKey, info: null });
      return;
    }
    fetchWalkingRoute(pts)
      .then((r) => {
        if (!live) return;
        if (!r) {
          setPlanRouteState({ key: planSelKey, info: null });
          return;
        }
        // Hotel meeting: onward transport is separate, so the
        // walking numbers cover the stops only, matching the
        // builder. Car-only guests walk from Four Seasons, so
        // that first leg stays walking there.
        const minutes = planHotelOn
          ? Math.max(0, r.minutes - (r.firstLegMinutes ?? 0))
          : r.minutes;
        const meters = planHotelOn
          ? Math.max(0, r.meters - (r.firstLegMeters ?? 0))
          : r.meters;
        setPlanRouteState({
          key: planSelKey,
          info: minutes > 0 ? { minutes, meters } : null,
        });
      })
      .catch(() => {
        if (live) setPlanRouteState({ key: planSelKey, info: null });
      });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [planSelKey]);
  const planRemaining = planRemainingMinutes(
    plan.duration,
    pt.visitMinutes,
    planRoute?.minutes ?? null,
  );
  const [hotelError, setHotelError] = useState(false);
  const [editing, setEditing] = useState<Record<number, boolean>>({});
  const fmtPlanTime = (min: number) => {
    if (min < 60) return `${min} ${bu.min_s}`;
    const h = Math.floor(min / 60);
    const r = min % 60;
    const hw = h === 1 ? bu.hour_s : bu.hours_s;
    return r ? `${h} ${hw} ${r} ${bu.min_s}` : `${h} ${hw}`;
  };
  const removePlanSel = (id: string) =>
    setPlan({ sel: plan.sel.filter((s) => s.id !== id) });

  function lineText(tp: import('@/lib/prices').TourPrice, it: (typeof items)[number]): string {
    const comp = lineComponents(tp, it);
    const curs = Object.keys(comp);
    // Food tour without the package: no money on the line, and it is
    // not "Free" either — it is a block of the guest's tour hours.
    if (curs.length === 0) {
      return tp.tastingPackage
        ? u.food_block_short || '3-hour block of your tour time'
        : u.free_word || 'Free';
    }
    return curs.map((c) => fmtMoney(c, comp[c])).join(' + ');
  }

  // The full basket as one message (Ergin, 2026-12-05): fixed-tour
  // items AND the builder day plan, used verbatim by both send
  // actions (WhatsApp and email), so the two can never diverge.
  function buildMessage(): string {
    const L: string[] = ['New booking: BYZIST website', ''];
    items.forEach((it, i) => {
      const tp = byId[it.tourId];
      const en = TOURS[it.tourId]?.content.en;
      if (!tp || !en) return;
      L.push(`${i + 1}. ${en.name}`);
      if (it.tier) L.push(`   Yacht: ${it.tier === 'luxury' ? 'Luxury (drinks included)' : 'Standard'}`);
      if (it.tourId === 'bosphorus-yacht') {
        L.push(it.yachtHotelPickup ? '   Yacht departure: the yacht picks the guest up at their hotel on the water (+' + fmtMoney('EUR', TOUR_EXTRAS.find((e) => e.id === 'yacht-hotel-pickup')?.price ?? 50) + ' / group).' : '   Yacht departure: Cibali, Kadir Has Üniversitesi, Haliç. Map: https://maps.app.goo.gl/rtrEtwKDpP1rraF18');
        if (it.yachtGuide) L.push('   Yacht extra: guide joins the yacht tour (+' + fmtMoney('EUR', TOUR_EXTRAS.find((e) => e.id === 'yacht-guide')?.price ?? 100) + ' / group).');
      }
      L.push(`   Date: ${it.date || '-'} · Guests: ${it.people}`);
      if (tp.ticket && it.ticket) {
        L.push(
          `   Entrance tickets: YES, ${fmtMoney(tp.ticket.currency, tp.ticket.amount)} / person × ${it.people}` +
            (it.skip ? ` + skip-the-line ${fmtMoney('EUR', tp.ticket.premium)} / person` : ''),
        );
      }
      if (tp.tastingPackage) {
        L.push(
          it.foodPkg
            ? `   Tasting package: YES, ${fmtMoney(tp.tastingPackage.currency, tp.tastingPackage.amount)} / person × ${it.people} (ferry and all tastings included)`
            : '   Tasting package: no, guests buy their own tastings at the stops',
        );
      }
      L.push(`   Price: ${lineText(tp, it)}`);
    });
    if (planActive) {
      L.push('', `Day plan: ${plan.duration} hours with Ergin (private guide ${fmtMoney('EUR', GUIDE_FEES[plan.duration])} / group)`);
      L.push(`   Date: ${meta.date || '-'} · Start: ${plan.startTime} · Guests: ${planGuests}`);
      pt.lines.forEach((l, i) => {
        const en = l.a.content.en;
        if (l.a.kind === 'ticket' && l.sel.ticket) {
          L.push(
            `   ${i + 1}. ${en.name}, ${l.sel.ticket === 'fast' ? 'Fast-Track' : 'Normal'} ticket × ${planGuests} guests, ${fmtMoney('EUR', l.amount)}`,
          );
        } else if (l.a.kind === 'group') {
          L.push(`   ${i + 1}. ${en.name}, ${fmtMoney('EUR', l.amount)} / group`);
        } else if (l.a.kind === 'block') {
          L.push(`   ${i + 1}. ${en.name}, 3-hour block of the tour (no extra charge)`);
          L.push(
            plan.foodPkg
              ? `      Tasting package: YES, ${fmtMoney('EUR', FOOD_PACKAGE_EUR)} / person × ${planGuests} guests, ${fmtMoney('EUR', FOOD_PACKAGE_EUR * planGuests)} (ferry and all tastings included)`
              : '      Tasting package: no, guests buy their own tastings at the stops',
          );
        } else if (l.a.kind === 'request') {
          L.push(`   ${i + 1}. ${en.name}, PRICE ON REQUEST (seasonal evening programme)`);
        } else {
          L.push(`   ${i + 1}. ${en.name}, Free`);
        }
      });
      if (pt.lines.some((l) => l.a.kind === 'group')) {
        L.push(plan.yachtDeparture === 'hotel' || plan.extras['yacht-hotel-pickup'] ? '   Yacht departure: the yacht picks the guest up at their hotel on the water (+' + fmtMoney('EUR', TOUR_EXTRAS.find((e) => e.id === 'yacht-hotel-pickup')?.price ?? 50) + ' / group).' : '   Yacht departure: Cibali, Kadir Has Üniversitesi, Haliç. Map: https://maps.app.goo.gl/rtrEtwKDpP1rraF18');
        if (plan.extras['yacht-guide']) L.push('   Yacht extra: guide joins the yacht tour (+' + fmtMoney('EUR', TOUR_EXTRAS.find((e) => e.id === 'yacht-guide')?.price ?? 100) + ' / group).');
      }
      if (planHotelOn && planHotel) {
        L.push(`   Tour extra: meet your guide at your hotel (+${fmtMoney('EUR', planHotel.price)} / group)`);
      }
      if (plan.guideOnly) {
        L.push('   Service: GUIDE ONLY (agency or own programme, places and tickets handled by the guest)');
      }
      if (planCarOn) {
        const car = TOUR_EXTRAS.find((e) => e.id === 'vehicle-transfer');
        if (planCarOnly && plan.hotelName.trim()) {
          L.push(`   Private car pickup: ${plan.hotelName.trim()}`);
          if (plan.hotelAddr.trim()) L.push(`   Hotel address: ${plan.hotelAddr.trim()}`);
          L.push('   The car brings the guest to the meeting point in front of Four Seasons Hotel Istanbul at Sultanahmet, where the guide meets them.');
        }
        L.push(`   Tour extra: private car (from ${fmtMoney('EUR', car?.price ?? 0)} / group, cash on the tour day)`);
      }
      L.push(`   Day plan total: ${fmtMoney('EUR', pt.total)}`);
      // One meeting point (Ergin, 2026-12-11): the picked hotel
      // when the hotel meeting is on, Four Seasons otherwise.
      if (planHotelOn && plan.hotelName.trim()) {
        L.push(`   Meeting point: ${plan.hotelName.trim()}`);
        if (plan.hotelAddr.trim()) L.push(`   Hotel address: ${plan.hotelAddr.trim()}`);
      } else {
        L.push('   Meeting point: You will meet your guide in front of Four Seasons Hotel Istanbul at Sultanahmet.');
      }
      const stops = plan.guideOnly
        ? []
        : pt.lines
            .filter((l) => l.a.kind === 'ticket' || l.a.kind === 'free')
            .map((l) => l.a);
      if (stops.length === 0) {
        L.push(
          '   Meeting point map: https://www.google.com/maps/search/?api=1&query=' +
            encodeURIComponent(
              (planHotelOn || planCarOnly) && plan.hotelName.trim()
                ? `${plan.hotelName.trim()} Istanbul`
                : 'Four Seasons Hotel Istanbul at Sultanahmet',
            ),
        );
      } else {
        const dest = stops[stops.length - 1];
        const way = stops.slice(0, -1).map((a) => `${a.lat},${a.lng}`).join('|');
        L.push(
          '   Meeting point and route map: https://www.google.com/maps/dir/?api=1' +
            `&origin=${
              (planHotelOn || planCarOnly) && plan.hotelLat != null && plan.hotelLng != null
                ? `${plan.hotelLat},${plan.hotelLng}`
                : (planHotelOn || planCarOnly) && plan.hotelName.trim()
                  ? encodeURIComponent(`${plan.hotelName.trim()} Istanbul`)
                  : `${START_POINT.lat},${START_POINT.lng}`
            }` +
            `&destination=${dest.lat},${dest.lng}` +
            (way ? `&waypoints=${encodeURIComponent(way)}` : '') +
            '&travelmode=walking',
        );
      }
    }
    const LANG_EN: Record<string, string> = { en: 'English', de: 'German', zh: 'Chinese', tr: 'Turkish', ru: 'Russian', fr: 'French' };
    L.push('', `Tour language: ${LANG_EN[plan.lang || meta.lang] || 'English'}`);
    currencies.forEach((cur) => {
      const t = totals[cur];
      L.push('');
      L.push(`Total (${cur}): ${fmtMoney(cur, t.subtotal)}`);
      L.push(`Deposit to confirm (${prices.depositPercent}%): ${fmtMoney(cur, t.deposit)}`);
      L.push(`Remainder on the day: ${fmtMoney(cur, t.remainder)}`);
    });
    if (planActive) {
      const cartEUR = currencies.reduce(
        (s, cur) => s + convertTo(cur, totals[cur].subtotal, 'EUR'),
        0,
      );
      L.push('', `Combined total: ${fmtMoney('EUR', cartEUR + pt.total)}`);
      L.push(
        `Deposit to confirm (${prices.depositPercent}%): ${fmtMoney('EUR', Math.round((cartEUR + pt.total) * prices.depositPercent) / 100)}`,
      );
    }
    L.push('', `Name: ${name.trim()} ${surname.trim()}`);
    L.push(`Phone: ${fullPhone()}`);
    L.push(`Email: ${email.trim()}`);
    return L.join('\n');
  }

  function fullPhone(): string {
    const raw = phone.trim();
    return raw.startsWith('+') ? raw : `${country.dial} ${raw.replace(/^0+/, '')}`;
  }

  // The hotel meeting extra is bookable from this review too
  // (Ergin, 2026-12-05): same plan slice, same rule as the builder,
  // no hotel name means neither send path fires.
  function planHotelInvalid(): boolean {
    if (planActive && (planHotelOn || planCarOn) && !plan.hotelName.trim()) {
      setHotelError(true);
      document
        .getElementById('bk-extras')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return true;
    }
    setHotelError(false);
    return false;
  }

  function confirm() {
    const bad = invalidContactField({ name, surname, email, phone });
    if (bad) {
      setContactError(true);
      const id = { name: 'bk-name', surname: 'bk-surname', email: 'bk-email', phone: 'bk-phone' }[bad];
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => el?.focus(), 350);
      return;
    }
    setContactError(false);
    if (planHotelInvalid()) return;
    const text = buildMessage();
    sendBookingEmailCopy(text, { name, surname, email, phone }, fullPhone());
    window.open(
      `https://wa.me/${prices.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
    );
  }


  if (items.length === 0 && !planActive) {
    return (
      <div>
        <p>{u.empty_cart}</p>
        <p>
          <Link className="btn accent" href={`/${locale}#builder`}>
            {u.see_tours}
          </Link>
        </p>
      </div>
    );
  }

  const ccQ = ccQuery.trim().toLowerCase().replace(/\+/g, '');
  const filteredCc = DIAL_CODES.filter(
    (c) =>
      !ccQ ||
      c.name.toLowerCase().includes(ccQ) ||
      c.dial.replace('+', '').startsWith(ccQ),
  );

  return (
    <div className="grid2">
      <div>
        {planActive && (
          <div className="cart-item">
            <div className="cart-item-head">
              <div className="cart-item-title-col">
                <h3>
                  {bu.summary_tour} · {planGuests} {u.guests}
                  {meta.date ? ` · ${meta.date}` : ''} · {plan.startTime}
                </h3>
                <div className="line-total">{fmtMoney('EUR', pt.total)}</div>
              </div>
            </div>
            <p className="small">
              <Link href={`/${locale}#tb-duration`} className="cart-add-more">
                {plan.duration} {bu.hours_word} · {bu.change_btn}
              </Link>{' '}
              ·{' '}
              <Link href={`/${locale}#tb-guests`} className="cart-add-more">
                {planGuests} {u.guests} · {bu.change_btn}
              </Link>{' '}
              ·{' '}
              <Link href={`/${locale}#tb-date`} className="cart-add-more">
                {meta.date || bu.sum_date} · {bu.change_btn}
              </Link>{' '}
              ·{' '}
              <Link href={`/${locale}#tb-start`} className="cart-add-more">
                {plan.startTime || bu.sum_time} · {bu.change_btn}
              </Link>{' '}
              ·{' '}
              <Link href={`/${locale}#itinerary`} className="cart-add-more">
                {plan.sel.length}{' '}
                {planPlaceWord(plan.sel.length)} · {bu.change_btn}
              </Link>
            </p>
            <div className="cart-item-controls">
              <div className="bk-plan-line">
                <span>
                  {bu.guide_line.replace('{h}', String(plan.duration))}
                </span>
                <span>{fmtMoney('EUR', pt.guideFee)}</span>
              </div>
              {pt.lines.map((l) => (
                <Fragment key={l.a.id}>
                <div className="bk-plan-line">
                  <span>
                    {l.a.content[locale].name}
                    <span className="bk-plan-detail">
                      {l.a.kind === 'ticket' && l.sel.ticket
                        ? `${l.sel.ticket === 'fast' ? bu.ticket_fast : bu.ticket_normal} · ${planGuests} ${u.guests} · ${bu.approx} ${fmtPlanTime(l.a.minutes)} · ${bu.entrance_line.replace('{price}', fmtMoney('EUR', l.a.ticket![l.sel.ticket === 'fast' ? 'fast' : 'normal']))}`
                        : l.a.kind === 'group'
                          ? `${l.sel.tier === 'vip' ? bu.yacht_vip : bu.yacht_standard} · ${fmtMoney('EUR', l.amount ?? 0)} ${bu.per_group} · ${bu.approx} ${fmtPlanTime(l.a.minutes)}`
                          : l.a.kind === 'block'
                            ? `${bu.approx} ${fmtPlanTime(l.a.minutes)}`
                            : `${bu.approx} ${fmtPlanTime(l.a.minutes)}`}
                    </span>
                    {l.a.kind === 'block' && (
                      <label className="cart-check cart-ticket-check">
                        <input
                          type="checkbox"
                          checked={plan.foodPkg}
                          onChange={(e) => setPlan({ foodPkg: e.target.checked })}
                        />
                        <span>
                          {u.food_pkg_title}: {fmtMoney('EUR', FOOD_PACKAGE_EUR)} {u.per_person}
                        </span>
                      </label>
                    )}
                    {l.a.kind === 'block' && !plan.foodPkg && (
                      <span className="bk-plan-detail">{u.food_own_line}</span>
                    )}
                  </span>
                  <span>
                    {l.a.kind === 'free'
                      ? bu.free_word
                      : l.a.kind === 'block'
                        ? bu.food_nocharge
                        : fmtMoney('EUR', l.amount)}
                    <button
                      type="button"
                      className="remove"
                      onClick={() => removePlanSel(l.a.id)}
                    >
                      {u.remove}
                    </button>
                  </span>
                </div>
                {l.a.kind === 'block' && plan.foodPkg && (
                  <>
                    <div className="bk-plan-line">
                      <span>
                        {bu.food_pkg_title}
                        <span className="bk-plan-detail">
                          {fmtMoney('EUR', FOOD_PACKAGE_EUR)} × {planGuests} {u.guests}
                        </span>
                      </span>
                      <span>{fmtMoney('EUR', FOOD_PACKAGE_EUR * planGuests)}</span>
                    </div>
                    <p className="small bk-pkg-list">{bu.food_pkg_line}</p>
                  </>
                )}
                </Fragment>
              ))}
              {pt.ticketsFee > 0 && (
                <div className="bk-plan-line">
                  <span>{bu.tickets_total_label}</span>
                  <span>{fmtMoney('EUR', pt.ticketsFee)}</span>
                </div>
              )}
              {planHotelOn && planHotel && (
                <div className="bk-plan-line">
                  <span>
                    {bu.hotel_line}
                    {plan.hotelName ? `: ${plan.hotelName}` : ''}
                  </span>
                  <span>{fmtMoney('EUR', planHotel.price)}</span>
                </div>
              )}
              <div className="bk-plan-line">
                <span>{bu.visit_label}</span>
                <span>{fmtPlanTime(pt.visitMinutes)}</span>
              </div>
              {planRoute && (
                <div className="bk-plan-line">
                  <span>{bu.walk_label}</span>
                  <span>{fmtPlanTime(planRoute.minutes)}</span>
                </div>
              )}
              {planRoute && (
                <div className="bk-plan-line">
                  <span>{bu.dist_label}</span>
                  <span>{fmtDistance(planRoute.meters, locale)}</span>
                </div>
              )}
              <div className="bk-plan-line">
                <span>{bu.time_left}</span>
                <span>{fmtPlanTime(Math.max(0, planRemaining))}</span>
              </div>
              {/* Tour extras on the review too (Ergin, 2026-12-05):
                  the same TOUR_EXTRAS data and the same plan slice
                  as the builder, so the hotel meeting can be added
                  or changed here and every total follows. The
                  vehicle transfer stays available:false and is
                  never rendered. */}
              <div className="bk-extras" id="bk-extras">
                <span className="bk-extras-title">{bu.extras_title}</span>
                {TOUR_EXTRAS.filter((ex) => extraApplies(ex, plan.sel)).map((ex) => {
                  const on = !!plan.extras[ex.id];
                  return (
                    <div key={ex.id}>
                      <label className="cart-check cart-ticket-check">
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() =>
                            setPlan({
                              extras: { ...plan.extras, [ex.id]: !on },
                            })
                          }
                        />
                        <span>
                          {bu[ex.titleKey]}: {ex.id === 'vehicle-transfer' ? `${bu.from_word} ` : '+'}{fmtMoney('EUR', ex.price)} {bu.per_group}
                        </span>
                      </label>
                      {ex.descKeys.map((k) => (
                        <p className="small" key={k}>
                          {String(bu[k]).replace('{price}', fmtMoney('EUR', ex.price))}
                        </p>
                      ))}
                      {ex.id === 'hotel-pickup' && (planHotelOn || planCarOn) && (
                        <div className="cart-inputs-grid">
                          <label className="cart-field">
                            <span>{bu.hotel_name_label}</span>
                            <input
                              id="bk-hotel-name"
                              value={plan.hotelName}
                              onChange={(e) => setPlan({ hotelName: e.target.value, hotelLat: null, hotelLng: null })}
                              placeholder={bu.hotel_name_ph}
                              autoComplete="off"
                            />
                          </label>
                          <label className="cart-field">
                            <span>{bu.hotel_addr_label}</span>
                            <input
                              value={plan.hotelAddr}
                              onChange={(e) => setPlan({ hotelAddr: e.target.value })}
                              placeholder={bu.hotel_addr_ph}
                            />
                          </label>
                        </div>
                      )}
                    </div>
                  );
                })}
                {hotelError && (
                  <p className="small" role="alert">
                    {bu.need_hotel}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
        {items.map((it, idx) => {
          const tp = byId[it.tourId];
          const tourDef = TOURS[it.tourId];
          if (!tp || !tourDef) return null;
          const c = tourDef.content[locale];
          // Values chosen on the tour page arrive prefilled and are
          // shown as one compact summary line (Ergin, 2026-12-05);
          // the full controls open only behind the Edit toggle.
          const summaryParts = [`${it.date || '-'} · ${it.people} ${u.guests}`];
          if (tp.luxuryGroup)
            summaryParts.push(it.tier === 'luxury' ? u.tier_luxury : u.tier_standard);
          if (tp.ticket && it.ticket) summaryParts.push(u.add_ticket);
          if (tp.ticket && it.skip) summaryParts.push(u.skip_add || 'Skip-the-line');
          if (tp.tastingPackage)
            summaryParts.push(it.foodPkg ? u.food_pkg_title : u.food_own_line);
          const itemSummary = summaryParts.join(' · ');
          return (
            <div className="cart-item" key={idx}>
              <div className="cart-item-head">
                <img
                  src={`/img/${tourDef.img}`}
                  alt={c.name}
                  loading="lazy"
                  decoding="async"
                  width={96}
                  height={76}
                />
                <div className="cart-item-title-col">
                  <h3>{c.name}</h3>
                  <div className="line-total">
                    {fmtComponentsDisp(lineComponents(tp, it)) ||
                      (tp.tastingPackage ? u.food_block_short : '')}
                  </div>
                </div>
              </div>
              {!editing[idx] ? (
                <div className="bk-item-summary">
                  <span>{itemSummary}</span>
                  <button
                    type="button"
                    className="bk-edit-toggle"
                    onClick={() => setEditing((p) => ({ ...p, [idx]: true }))}
                  >
                    {bu.change_btn}
                  </button>
                  <button type="button" className="remove" onClick={() => remove(idx)}>
                    {u.remove}
                  </button>
                </div>
              ) : (
              <div className="cart-item-controls">
                <div className="cart-inputs-grid">
                  <label className="cart-field">
                    <span>{u.date}</span>
                    <input
                      type="date" min={new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Istanbul' })}
                      value={it.date}
                      onChange={(e) => update(idx, { date: e.target.value })}
                    />
                  </label>
                  <label className="cart-field">
                    <span>{u.guests}</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={tp.minGuests}
                      max={tp.maxGuests}
                      value={it.people}
                      onChange={(e) =>
                        update(idx, {
                          people: Math.min(
                            tp.maxGuests,
                            Math.max(tp.minGuests, parseInt(e.target.value, 10) || tp.minGuests),
                          ),
                        })
                      }
                    />
                  </label>
                </div>
                {tp.luxuryGroup && (
                  <div className="cart-options">
                    <label className="cart-check">
                      <input
                        type="radio"
                        name={`tier-${idx}`}
                        checked={it.tier !== 'luxury'}
                        onChange={() => update(idx, { tier: 'standard' })}
                      />
                      <span>{u.tier_standard}</span>
                    </label>
                    <label className="cart-check">
                      <input
                        type="radio"
                        name={`tier-${idx}`}
                        checked={it.tier === 'luxury'}
                        onChange={() => update(idx, { tier: 'luxury' })}
                      />
                      <span>{u.tier_luxury}</span>
                    </label>
                  </div>
                )}
                {tp.ticket && (
                  <>
                    <label className="cart-check cart-ticket-check">
                      <input
                        type="checkbox"
                        checked={!!it.ticket}
                        onChange={(e) =>
                          update(idx, {
                            ticket: e.target.checked,
                            skip: e.target.checked ? it.skip : undefined,
                          })
                        }
                      />
                      <span>
                        {u.add_ticket}: {fmtMoneyD(tp.ticket.currency, tp.ticket.amount)}{' '}
                        {u.per_person}
                      </span>
                    </label>
                    <label className="cart-check cart-ticket-check">
                      <input
                        type="checkbox"
                        checked={!!it.skip}
                        disabled={!it.ticket}
                        onChange={(e) => update(idx, { skip: e.target.checked })}
                      />
                      <span>
                        {u.skip_add || 'Add skip-the-line ticket'}: {fmtMoneyD('EUR', tp.ticket.premium)}{' '}
                        {u.per_person}
                      </span>
                    </label>
                  </>
                )}
                {tp.tastingPackage && (
                  <>
                    <label className="cart-check cart-ticket-check">
                      <input
                        type="checkbox"
                        checked={!!it.foodPkg}
                        onChange={(e) => update(idx, { foodPkg: e.target.checked })}
                      />
                      <span>
                        {u.food_pkg_title}: {fmtMoneyD(tp.tastingPackage.currency, tp.tastingPackage.amount)}{' '}
                        {u.per_person}
                      </span>
                    </label>
                    <p className="small">{it.foodPkg ? u.food_pkg_line : u.food_own_line}</p>
                  </>
                )}
                <div className="cart-item-foot">
                  <button type="button" className="remove" onClick={() => remove(idx)}>
                    {u.remove}
                  </button>
                  <button
                    type="button"
                    className="bk-edit-toggle"
                    onClick={() => setEditing((p) => ({ ...p, [idx]: false }))}
                  >
                    {bu.edit_done}
                  </button>
                </div>
              </div>
              )}
            </div>
          );
        })}
        <p>
          <Link href={`/${locale}#builder`} className="cart-add-more">
            + {u.add_another}
          </Link>
        </p>
        <div className="field">
          <label htmlFor="bk-name">{bu.f_name}</label>
          <input id="bk-name" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} required aria-required="true" />
        </div>
        <div className="field">
          <label htmlFor="bk-surname">{bu.f_surname}</label>
          <input id="bk-surname" autoComplete="family-name" value={surname} onChange={(e) => setSurname(e.target.value)} required aria-required="true" />
        </div>
        <div className="field">
          <label htmlFor="bk-phone">{u.your_phone}</label>
          <div className="bk-phone-row">
            <div className="bk-cc" ref={ccRef}>
              <button
                type="button"
                className="bk-cc-btn"
                aria-haspopup="listbox"
                aria-expanded={ccOpen}
                aria-label={`${country.name} ${country.dial}`}
                title={`${country.name} ${country.dial}`}
                onClick={() => {
                  setCcOpen((o) => !o);
                  setCcQuery('');
                }}
              >
                {/* Audit #12: the closed button shows the dial code
                    only: "Turkey +90" was clipped to "+9" by the
                    chevron at phone widths. Full names live in the
                    panel (and in the aria-label/title). */}
                <span className="bk-cc-label">{country.dial}</span>
                <span className="bk-cc-chev" aria-hidden="true">
                  ▾
                </span>
              </button>
              {ccOpen && (
                <div className="bk-cc-panel">
                  <input
                    className="bk-cc-search"
                    autoFocus
                    value={ccQuery}
                    onChange={(e) => setCcQuery(e.target.value)}
                    placeholder={u.cc_search}
                  />
                  <ul className="bk-cc-list" role="listbox">
                    {filteredCc.map((c) => (
                      <li key={c.name}>
                        <button
                          type="button"
                          className="bk-cc-item"
                          onClick={() => {
                            setCountry(c);
                            setCcOpen(false);
                          }}
                        >
                          <span>{c.name}</span>
                          <span className="bk-cc-dial">{c.dial}</span>
                        </button>
                      </li>
                    ))}
                    {filteredCc.length === 0 && <li className="bk-cc-empty">{u.cc_nomatch}</li>}
                  </ul>
                </div>
              )}
            </div>
            <input
              id="bk-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="555 123 45 67"
              required
              aria-required="true"
            />
          </div>
        </div>
        <div className="field">
          <label htmlFor="bk-email">{u.your_email || 'Your email'}</label>
          <input
            id="bk-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-required="true"
          />
          {contactError && (
            <p className="tb-form-err" role="alert">
              {bu.need_contact}
            </p>
          )}
        </div>
      </div>
      <aside className="totals">
        {(() => {
          const dt0 = displayTotals(items, byId, prices.depositPercent);
          const planEUR = planActive ? pt.total : 0;
          const dt = {
            subtotal: dt0.subtotal + planEUR,
            deposit:
              Math.round((dt0.subtotal + planEUR) * prices.depositPercent) / 100,
            remainder:
              dt0.subtotal +
              planEUR -
              Math.round((dt0.subtotal + planEUR) * prices.depositPercent) / 100,
          };
          return (
            <div>
              {/* One headline total for the whole basket (Ergin,
                  2026-12-05): fixed items plus the day plan, never
                  fixed-only with the plan appended below. */}
              <div className="trow">
                <span>{u.total}</span>
                <span>{fmtMoneyD('EUR', dt.subtotal)}</span>
              </div>
              <div className="trow dep">
                <span>
                  {u.deposit}
                </span>
                <span>{fmtMoneyD('EUR', dt.deposit)}</span>
              </div>
              <div className="trow">
                <span>{u.remainder}</span>
                <span>{fmtMoneyD('EUR', dt.remainder)}</span>
              </div>
              {planActive && (
                <div className="trow">
                  <span>
                    {bu.summary_tour} ({plan.duration} {bu.hours_word})
                  </span>
                  <span>{fmtMoneyD('EUR', pt.total)}</span>
                </div>
              )}
            </div>
          );
        })()}
        <button className="confirm-btn" onClick={confirm} style={{ marginTop: 16 }}>
          {u.confirm}
        </button>
        <p className="small">{u.booking_note}</p>
        <button
          className="remove"
          onClick={() => {
            clear();
            clearPlan();
          }}
        >
          {u.remove} · all
        </button>
      </aside>
    </div>
  );
}
