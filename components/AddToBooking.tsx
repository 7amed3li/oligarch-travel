'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from './CartProvider';
import {
  fmtComponentsDisp,
  fmtMoney,
  fmtMoneyD,
  lineComponents,
  mergeComponents,
  ticketPerPersonDisplay,
} from '@/lib/cart';
import type { TourPrice } from '@/lib/prices';
import type { Locale } from '@/data/tours';
import { YACHT_GUIDE_FEE, YACHT_HOTEL_PICKUP_FEE, YACHT_DEPARTURE } from '@/data/builder';

export interface OtherTour {
  id: string;
  name: string;
  price: TourPrice;
}

const COPY: Record<
  Locale,
  {
    estimatedTotal: string;
    trustNote: string;
    decGuests: string;
    incGuests: string;
    yachtGuide: string;
    yachtHotel: string;
    yachtDeparture: string;
  }
> = {
  en: {
    estimatedTotal: 'Estimated total',
    trustNote: 'No online card required · Confirmed personally on WhatsApp',
    decGuests: 'Decrease guests',
    incGuests: 'Increase guests',
    yachtGuide: 'Your guide joins the yacht tour',
    yachtHotel: 'The yacht picks you up at your hotel',
    yachtDeparture: 'Departure: Cibali, Kadir Has Üniversitesi, Haliç',
  },
  de: {
    estimatedTotal: 'Geschätzter Gesamtpreis',
    trustNote: 'Keine Kreditkarte nötig · Persönliche Bestätigung per WhatsApp',
    decGuests: 'Gästezahl verringern',
    incGuests: 'Gästezahl erhöhen',
    yachtGuide: 'Ihr Guide kommt mit auf die Yachttour',
    yachtHotel: 'Die Yacht holt Sie an Ihrem Hotel ab',
    yachtDeparture: 'Abfahrt: Cibali, Kadir Has Üniversitesi, Haliç',
  },
  zh: {
    estimatedTotal: '预计总计',
    trustNote: '无需在线刷卡 · Ergin 通过 WhatsApp 亲自确认',
    decGuests: '减少人数',
    incGuests: '增加人数',
    yachtGuide: '导游随船同行',
    yachtHotel: '游艇到您的酒店接您',
    yachtDeparture: '出发点：Cibali, Kadir Has Üniversitesi, Haliç',
  },
  tr: {
    estimatedTotal: 'Tahmini toplam',
    trustNote: 'Online kart gerekmez · WhatsApp üzerinden bizzat onay',
    decGuests: 'Kişi sayısını azalt',
    incGuests: 'Kişi sayısını artır',
    yachtGuide: 'Rehberiniz yat turuna katılsın',
    yachtHotel: 'Tekne sizi otelinizden alsın',
    yachtDeparture: 'Kalkış: Cibali, Kadir Has Üniversitesi, Haliç',
  },
  ru: {
   "decGuests": "Уменьшить число гостей",
   "estimatedTotal": "Предварительная сумма",
   "incGuests": "Увеличить число гостей",
   "yachtGuide": "Гид присоединяется к прогулке на яхте",
   "yachtHotel": "Яхта забирает вас из отеля",
   "yachtDeparture": "Отправление: Cibali, Kadir Has Üniversitesi, Haliç",
   "trustNote": "Карта онлайн не нужна · Подтверждение лично в WhatsApp"
  },
  "fr": {
   "decGuests": "Diminuer les invités",
   "estimatedTotal": "Total estimé",
   "incGuests": "Augmenter les invités",
   "yachtGuide": "Votre guide monte à bord du yacht",
   "yachtHotel": "Le yacht vient vous chercher à votre hôtel",
   "yachtDeparture": "Départ : Cibali, Kadir Has Üniversitesi, Haliç",
   "trustNote": "Aucune carte en ligne requise · Confirmé personnellement sur WhatsApp"
  }
};

export default function AddToBooking({
  locale,
  u,
  tourId,
  price,
  others = [],
}: {
  locale: Locale;
  u: any;
  tourId: string;
  price: TourPrice;
  others?: OtherTour[];
}) {
  const { add, meta } = useCart();
  const router = useRouter();
  const t = COPY[locale] ?? COPY.en;
  const isYacht = tourId === 'bosphorus-yacht';
  // Food tour (Ergin, 2026-12-05): no base price; the tour is a
  // 3-hour block of the guide's hours. The only charge is the
  // optional per-person tasting package.
  const isFood = !!price.tastingPackage;

  const [tier, setTier] = useState<'standard' | 'luxury'>('standard');
  const [ticket, setTicket] = useState(false);
  const [skip, setSkip] = useState(false);
  const [foodPkg, setFoodPkg] = useState(false);
  const [yachtGuide, setYachtGuide] = useState(false);
  const [yachtHotel, setYachtHotel] = useState(false);
  const [date, setDate] = useState(meta.date || '');
  const [people, setPeople] = useState(
    Math.min(price.maxGuests, Math.max(price.minGuests, meta.people || Math.max(2, price.minGuests))),
  );

  // Optional second tour, added in the same form.
  const [addOther, setAddOther] = useState(false);
  const [otherId, setOtherId] = useState(others[0]?.id || '');
  const [oTicket, setOTicket] = useState(false);
  const [oTier, setOTier] = useState<'standard' | 'luxury'>('standard');
  const [oDate, setODate] = useState('');
  const [oPeople, setOPeople] = useState(2);
  const other = others.find((o) => o.id === otherId);

  const [added, setAdded] = useState(false);

  const clamp = (n: number, p: TourPrice) =>
    Math.min(p.maxGuests, Math.max(p.minGuests, n || p.minGuests));

  const opts = () => ({
    ticket: price.ticket ? ticket : undefined,
    skip: price.ticket && ticket ? skip : undefined,
    tier: isYacht ? tier : undefined,
    foodPkg: price.tastingPackage ? foodPkg : undefined,
    yachtGuide: isYacht ? yachtGuide : undefined,
    yachtHotelPickup: isYacht ? yachtHotel : undefined,
  });

  const doAdd = () => {
    add(tourId, date, clamp(people, price), opts());
    if (addOther && other) {
      add(other.id, oDate, clamp(oPeople, other.price), {
        ticket: other.price.ticket ? oTicket : undefined,
        tier: other.id === 'bosphorus-yacht' ? oTier : undefined,
      });
    }
  };

  // Live multi-currency total preview
  const primaryGuests = clamp(people, price);
  const comp = lineComponents(price, {
    tourId,
    date,
    people: primaryGuests,
    ticket: price.ticket ? ticket : undefined,
    skip: price.ticket && ticket ? skip : undefined,
    tier: isYacht ? tier : undefined,
    foodPkg: price.tastingPackage ? foodPkg : undefined,
    yachtGuide: isYacht ? yachtGuide : undefined,
    yachtHotelPickup: isYacht ? yachtHotel : undefined,
  });
  if (addOther && other) {
    mergeComponents(
      comp,
      lineComponents(other.price, {
        tourId: other.id,
        date: oDate,
        people: clamp(oPeople, other.price),
        ticket: other.price.ticket ? oTicket : undefined,
        tier: other.id === 'bosphorus-yacht' ? oTier : undefined,
      }),
    );
  }
  const curKeys = Object.keys(comp);
  const totalSummary =
    curKeys.length === 0
      ? isFood
        ? u.food_block_short || '3-hour block of your tour time'
        : u.free_word || u.free || 'Free'
      : fmtComponentsDisp(comp);

  const selectStyle = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: 8,
    border: '1px solid #CBD5E1',
    background: '#fff',
    fontSize: 16,
    minHeight: 44,
  } as const;

  const otherMin = other?.price.minGuests || 1;
  const otherMax = other?.price.maxGuests || 8;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        doAdd();
        setAdded(true);
        setTimeout(() => setAdded(false), 2600);
      }}
    >
      {isYacht && (
        <div className="field">
          <label>{u.tier_label || 'Yacht Tier'}</label>
          <div
            className="bk-tier-grid"
            role="radiogroup"
            aria-label={u.tier_label || 'Yacht Tier'}
          >
            <button
              type="button"
              role="radio"
              aria-checked={tier === 'standard'}
              className={tier === 'standard' ? 'bk-tier-btn is-selected' : 'bk-tier-btn'}
              onClick={() => setTier('standard')}
            >
              <span>{u.tier_standard || 'Standard Yacht: €500 (2 hrs)'}</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={tier === 'luxury'}
              className={tier === 'luxury' ? 'bk-tier-btn is-selected' : 'bk-tier-btn'}
              onClick={() => setTier('luxury')}
            >
              <span>{u.tier_luxury || 'Luxury Yacht: €700 (2 hrs, drinks included)'}</span>
            </button>
          </div>
        </div>
      )}

      {isYacht && (
        <>
          <p className="tb-opt-desc">
            {t.yachtDeparture}{' '}
            <a href={YACHT_DEPARTURE.maps} target="_blank" rel="noopener noreferrer">Google Maps</a>
          </p>
          <div className={yachtGuide ? 'ticketbox is-checked' : 'ticketbox'}>
            <label className="tb-row">
              <input type="checkbox" checked={yachtGuide} onChange={(e) => setYachtGuide(e.target.checked)} />
              <span>{t.yachtGuide} + <strong>{fmtMoney('EUR', YACHT_GUIDE_FEE)}</strong></span>
            </label>
          </div>
          <div className={yachtHotel ? 'ticketbox is-checked' : 'ticketbox'}>
            <label className="tb-row">
              <input type="checkbox" checked={yachtHotel} onChange={(e) => setYachtHotel(e.target.checked)} />
              <span>{t.yachtHotel} + <strong>{fmtMoney('EUR', YACHT_HOTEL_PICKUP_FEE)}</strong></span>
            </label>
          </div>
        </>
      )}

      {price.ticket && (
        <>
          <div className={ticket ? 'ticketbox is-checked' : 'ticketbox'}>
            <label className="tb-row">
              <input
                type="checkbox"
                checked={ticket}
                onChange={(e) => {
                  setTicket(e.target.checked);
                  if (!e.target.checked) setSkip(false);
                }}
              />
              <span>
                {u.add_ticket || 'Add entrance tickets'} +{' '}
                <strong>
                  {fmtMoneyD(price.ticket.currency, price.ticket.amount)} × {clamp(people, price)}{' '}
                  {u.guests}
                </strong>
              </span>
            </label>
          </div>
          <div className={skip ? 'ticketbox is-checked' : 'ticketbox'}>
            <label className="tb-row">
              <input
                type="checkbox"
                checked={skip}
                disabled={!ticket}
                onChange={(e) => setSkip(e.target.checked)}
              />
              <span>
                {u.skip_add || 'Add skip-the-line ticket'} +{' '}
                <strong>
                  {fmtMoneyD('EUR', price.ticket.premium)} {u.per_person}
                </strong>
              </span>
            </label>
            <p className="tb-note">{u.skip_note}</p>
          </div>
        </>
      )}

      {price.tastingPackage && (
        <>
          <p className="tb-note">{u.food_block_short}</p>
          <div className={foodPkg ? 'ticketbox is-checked' : 'ticketbox'}>
            <label className="tb-row">
              <input
                type="checkbox"
                checked={foodPkg}
                onChange={(e) => setFoodPkg(e.target.checked)}
              />
              <span>
                {u.food_pkg_title || 'Tasting package'} +{' '}
                <strong>
                  {fmtMoneyD(price.tastingPackage.currency, price.tastingPackage.amount)} ×{' '}
                  {clamp(people, price)} {u.guests}
                </strong>
              </span>
            </label>
            <p className="tb-note">{u.food_pkg_line}</p>
            {!foodPkg && <p className="tb-note">{u.food_own_line}</p>}
          </div>
        </>
      )}

      <div className="field-row-2">
        <div className="field">
          <label htmlFor="bk-date">{u.date}</label>
          <input
            id="bk-date"
            type="date" min={new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Istanbul' })}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="bk-people-val">{u.guests}</label>
          <div className="bk-stepper">
            <button
              type="button"
              className="bk-step-btn"
              onClick={() => setPeople((v) => Math.max(price.minGuests, v - 1))}
              disabled={primaryGuests <= price.minGuests}
              aria-label={t.decGuests}
            >
              −
            </button>
            <span id="bk-people-val" className="bk-step-val">
              {primaryGuests}
            </span>
            <button
              type="button"
              className="bk-step-btn"
              onClick={() => setPeople((v) => Math.min(price.maxGuests, v + 1))}
              disabled={primaryGuests >= price.maxGuests}
              aria-label={t.incGuests}
            >
              +
            </button>
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <div className="addother">
          <label className="ao-toggle">
            <input
              type="checkbox"
              checked={addOther}
              onChange={(e) => setAddOther(e.target.checked)}
            />
            <span>{u.add_other || 'Add another tour too'}</span>
          </label>
          {addOther && (
            <div className="ao-fields">
              <div className="field">
                <label htmlFor="ao-tour">{u.choose_tour}</label>
                <select
                  id="ao-tour"
                  value={otherId}
                  onChange={(e) => {
                    setOtherId(e.target.value);
                    setOTicket(false);
                  }}
                  style={selectStyle}
                >
                  {others.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}
                    </option>
                  ))}
                </select>
              </div>
              {other?.id === 'bosphorus-yacht' && (
                <div className="field">
                  <label>{u.tier_label || 'Yacht Option'}</label>
                  <div
                    className="bk-tier-grid"
                    role="radiogroup"
                    aria-label={u.tier_label || 'Yacht Option'}
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={oTier === 'standard'}
                      className={oTier === 'standard' ? 'bk-tier-btn is-selected' : 'bk-tier-btn'}
                      onClick={() => setOTier('standard')}
                    >
                      <span>{u.tier_standard || 'Standard Yacht: €500'}</span>
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={oTier === 'luxury'}
                      className={oTier === 'luxury' ? 'bk-tier-btn is-selected' : 'bk-tier-btn'}
                      onClick={() => setOTier('luxury')}
                    >
                      <span>{u.tier_luxury || 'Luxury Yacht: €700 (drinks included)'}</span>
                    </button>
                  </div>
                </div>
              )}
              {other?.price.ticket && (
                <div className={oTicket ? 'ticketbox is-checked' : 'ticketbox'}>
                  <label className="tb-row">
                    <input
                      type="checkbox"
                      checked={oTicket}
                      onChange={(e) => setOTicket(e.target.checked)}
                    />
                    <span>
                      {u.add_ticket || 'Add entrance tickets'} -{' '}
                      <strong>
                        {ticketPerPersonDisplay(other.price)} {u.per_person}
                      </strong>
                    </span>
                  </label>
                  <p className="tb-note">{u.skip_note}</p>
                </div>
              )}
              <div className="field-row-2">
                <div className="field">
                  <label htmlFor="ao-date">{u.date}</label>
                  <input
                    id="ao-date"
                    type="date" min={new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Istanbul' })}
                    value={oDate}
                    onChange={(e) => setODate(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="ao-people-val">{u.guests}</label>
                  <div className="bk-stepper">
                    <button
                      type="button"
                      className="bk-step-btn"
                      onClick={() => setOPeople((v) => Math.max(otherMin, v - 1))}
                      disabled={oPeople <= otherMin}
                      aria-label={t.decGuests}
                    >
                      −
                    </button>
                    <span id="ao-people-val" className="bk-step-val">
                      {Math.min(otherMax, Math.max(otherMin, oPeople))}
                    </span>
                    <button
                      type="button"
                      className="bk-step-btn"
                      onClick={() => setOPeople((v) => Math.min(otherMax, v + 1))}
                      disabled={oPeople >= otherMax}
                      aria-label={t.incGuests}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="bk-live-total">
        <span>{t.estimatedTotal}</span>
        <strong>{totalSummary}</strong>
      </div>

      <p className="bk-trust-note">{t.trustNote}</p>

      <div className="book-actions">
        <button
          type="button"
          className="bk-primary-btn"
          onClick={() => {
            doAdd();
            router.push(`/${locale}/booking`);
          }}
        >
          {u.book_now}
        </button>
        <button
          type="submit"
          className={added ? 'bk-add-btn is-added' : 'bk-add-btn'}
        >
          {added ? u.added : u.add_to_booking}
        </button>
      </div>
    </form>
  );
}
