'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from './CartProvider';
import { fmtMoneyD } from '@/lib/cart';
import {
  BUILDER_UI,
  FOOD_BLOCK_MINUTES,
  FOOD_TOUR_ID,
  GUIDE_FEES,
  builderTotals,
} from '@/data/builder';
import { formatGuideFee } from '@/lib/routePricing';
import type { Locale } from '@/data/tours';
import type { TourPrice } from '@/lib/prices';

// The food tour's booking box (Ergin, 2026-12-05). The food tour
// is not a fixed tour: it buys no guide hours of its own, it is a
// 3-hour block inside the day plan. The old box added it to the
// fixed cart, where it sat next to the plan and could be
// double-added. This box writes to the builder plan slice instead:
// no plan yet, it starts one with the block and the 3-hour service
// preselected; a plan exists, the block joins it subject to the
// same time budget the builder enforces, with the same refusal
// notice. The tasting package checkbox writes to the same slice.
const COPY: Record<
  Locale,
  {
    estimatedTotal: string;
    guideFeeLine: string;
    trustNote: string;
    decGuests: string;
    incGuests: string;
  }
> = {
  en: {
    estimatedTotal: 'Estimated total',
    guideFeeLine: 'Guide fee: 3 hours {fee3} or 6 hours {fee6} per group. The tasting package above is optional and per person.',
    trustNote: 'No online card required · Confirmed personally on WhatsApp',
    decGuests: 'Decrease guests',
    incGuests: 'Increase guests',
  },
  de: {
    estimatedTotal: 'Geschätzter Gesamtpreis',
    guideFeeLine: 'Guide-Gebühr: 3 Stunden {fee3} oder 6 Stunden {fee6} pro Gruppe. Das Verkostungspaket oben ist optional und gilt pro Person.',
    trustNote: 'Keine Kreditkarte nötig · Persönliche Bestätigung per WhatsApp',
    decGuests: 'Gästezahl verringern',
    incGuests: 'Gästezahl erhöhen',
  },
  zh: {
    estimatedTotal: '预计总计',
    guideFeeLine: '导游费：3 小时每组 {fee3}，6 小时每组 {fee6}。上面的品尝套餐可选，按人收费。',
    trustNote: '无需在线刷卡 · Ergin 通过 WhatsApp 亲自确认',
    decGuests: '减少人数',
    incGuests: '增加人数',
  },
  tr: {
    estimatedTotal: 'Tahmini toplam',
    guideFeeLine: 'Rehber ücreti: grup başına 3 saat {fee3} veya 6 saat {fee6}. Yukarıdaki tadım paketi isteğe bağlıdır ve kişi başıdır.',
    trustNote: 'Online kart gerekmez · WhatsApp üzerinden bizzat onay',
    decGuests: 'Kişi sayısını azalt',
    incGuests: 'Kişi sayısını artır',
  },
  ru: {
    decGuests: 'Уменьшить число гостей',
    estimatedTotal: 'Предварительная сумма',
    guideFeeLine: 'Услуги гида: 3 часа {fee3} или 6 часов {fee6} за группу. Дегустационный пакет выше необязателен и оплачивается с человека.',
    incGuests: 'Увеличить число гостей',
    trustNote: 'Карта онлайн не нужна · Подтверждение лично в WhatsApp',
  },
  fr: {
    decGuests: 'Diminuer les invités',
    estimatedTotal: 'Total estimé',
    guideFeeLine: 'Frais de guide : 3 heures {fee3} ou 6 heures {fee6} par groupe. Le forfait dégustation ci-dessus est optionnel et par personne.',
    incGuests: 'Augmenter les invités',
    trustNote: 'Aucune carte en ligne requise · Confirmé personnellement sur WhatsApp',
  },
};

export default function FoodPlanBox({
  locale,
  u,
  price,
}: {
  locale: Locale;
  u: any;
  price: TourPrice;
}) {
  const { plan, setPlan, meta, setMeta } = useCart();
  const router = useRouter();
  const t = COPY[locale] ?? COPY.en;
  const bu = BUILDER_UI[locale] ?? BUILDER_UI.en;

  const inPlan = plan.sel.some((s) => s.id === FOOD_TOUR_ID);
  const [pkgLocal, setPkgLocal] = useState<boolean | null>(null);
  const pkgOn = inPlan ? plan.foodPkg : (pkgLocal ?? false);
  const [date, setDate] = useState(meta.date || '');
  const [people, setPeople] = useState(
    Math.min(
      price.maxGuests,
      Math.max(price.minGuests, meta.people || Math.max(2, price.minGuests)),
    ),
  );
  const [notice, setNotice] = useState(false);
  const [added, setAdded] = useState(false);

  const clamp = (n: number) =>
    Math.min(price.maxGuests, Math.max(price.minGuests, n || price.minGuests));
  const guests = clamp(people);

  // Live preview of the plan as it would stand after this box:
  // same totals helper the builder and the booking review use.
  const simSel = inPlan ? plan.sel : [...plan.sel, { id: FOOD_TOUR_ID }];
  const simDuration =
    !inPlan && plan.sel.length === 0 ? 3 : plan.duration;
  const simTotals = builderTotals(simSel, simDuration, plan.extras, pkgOn, guests);

  function setPkg(checked: boolean) {
    if (inPlan) setPlan({ ...plan, foodPkg: checked });
    else setPkgLocal(checked);
  }

  // Returns false when the block does not fit the existing plan's
  // hours; the refusal notice is the builder's own wording.
  function doAdd(): boolean {
    setMeta({ date, people: guests });
    if (inPlan) {
      setPlan({ ...plan, foodPkg: pkgOn });
      setNotice(false);
      return true;
    }
    if (plan.sel.length === 0) {
      setPlan({
        duration: 3,
        sel: [{ id: FOOD_TOUR_ID }],
        extras: {},
        hotelName: '',
        hotelAddr: '',
        foodPkg: pkgOn,
      });
      setNotice(false);
      return true;
    }
    const cur = builderTotals(plan.sel, plan.duration, plan.extras, plan.foodPkg, guests);
    if (cur.visitMinutes + FOOD_BLOCK_MINUTES > plan.duration * 60) {
      setNotice(true);
      return false;
    }
    setPlan({
      ...plan,
      sel: [...plan.sel, { id: FOOD_TOUR_ID }],
      foodPkg: pkgOn,
    });
    setNotice(false);
    return true;
  }

  function removeBlock() {
    setPlan({
      ...plan,
      sel: plan.sel.filter((s) => s.id !== FOOD_TOUR_ID),
      foodPkg: false,
    });
    setPkgLocal(null);
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (doAdd()) {
          setAdded(true);
          setTimeout(() => setAdded(false), 2600);
        }
      }}
    >
      <p className="tb-note">{u.food_block_short}</p>
      {price.tastingPackage && (
        <div className={pkgOn ? 'ticketbox is-checked' : 'ticketbox'}>
          <label className="tb-row">
            <input
              type="checkbox"
              checked={pkgOn}
              onChange={(e) => setPkg(e.target.checked)}
            />
            <span>
              {u.food_pkg_title || 'Tasting package'} +{' '}
              <strong>
                {fmtMoneyD(price.tastingPackage.currency, price.tastingPackage.amount)} ×{' '}
                {guests} {u.guests}
              </strong>
            </span>
          </label>
          <p className="tb-note">
            {t.guideFeeLine
              .replace('{fee3}', formatGuideFee(locale, GUIDE_FEES[3]))
              .replace('{fee6}', formatGuideFee(locale, GUIDE_FEES[6]))}
          </p>
          <p className="tb-note">{u.food_pkg_line}</p>
          {!pkgOn && <p className="tb-note">{u.food_own_line}</p>}
        </div>
      )}

      <div className="field-row-2">
        <div className="field">
          <label htmlFor="bk-date">{u.date}</label>
          <input
            id="bk-date"
            type="date"
            min={new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Istanbul' })}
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
              disabled={guests <= price.minGuests}
              aria-label={t.decGuests}
            >
              −
            </button>
            <span id="bk-people-val" className="bk-step-val">
              {guests}
            </span>
            <button
              type="button"
              className="bk-step-btn"
              onClick={() => setPeople((v) => Math.min(price.maxGuests, v + 1))}
              disabled={guests >= price.maxGuests}
              aria-label={t.incGuests}
            >
              +
            </button>
          </div>
        </div>
      </div>

      {notice && (
        <p className="tb-hint" role="alert">
          {bu.time_full.replace('{h}', String(plan.duration))}
        </p>
      )}

      <div className="bk-live-total">
        <span>{t.estimatedTotal}</span>
        <strong>{fmtMoneyD('EUR', simTotals.total)}</strong>
      </div>

      <p className="bk-trust-note">{t.trustNote}</p>

      <div className="book-actions">
        <button
          type="button"
          className="bk-primary-btn"
          onClick={() => {
            if (doAdd()) router.push(`/${locale}/booking`);
          }}
        >
          {u.book_now}
        </button>
        <button
          type="submit"
          className={added || inPlan ? 'bk-add-btn is-added' : 'bk-add-btn'}
        >
          {added || inPlan ? u.added : u.add_to_booking}
        </button>
      </div>
      {inPlan && (
        <button type="button" className="bk-remove-link" onClick={removeBlock}>
          {u.remove}
        </button>
      )}
    </form>
  );
}
