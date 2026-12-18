'use client';

import { useRouter } from 'next/navigation';
import { useCart } from './CartProvider';
import { builderTotals } from '@/data/builder';
import type { Locale } from '@/data/tours';
import {
  ROUTE_CTA,
  routeGuidanceText,
  type GuideFees,
  type RouteTourId,
} from '@/lib/routePricing';

// Route pages stay live for SEO, but they no longer add a retired
// set-tour price to the cart. This box carries the route's builder
// stop(s) into the shared day plan, where the guest chooses the
// 3-hour or 6-hour private guide service.
const ROUTE_STOPS: Record<RouteTourId, string[]> = {
  'full-day-istanbul': [],
  'half-day-istanbul': [],
  'hagia-sophia': ['hagia-sophia'],
  'topkapi-palace': ['topkapi'],
  'basilica-cistern': ['basilica-cistern'],
  'sultanahmet-hippodrome': ['sultanahmet'],
  'bazaars-tour': ['grand-bazaar', 'spice-bazaar'],
};

export default function RoutePlanBox({
  locale,
  tourId,
  guideFees,
}: {
  locale: Locale;
  tourId: RouteTourId;
  guideFees?: GuideFees;
}) {
  const { plan, setPlan, meta } = useCart();
  const router = useRouter();

  function openBuilder() {
    const stops = ROUTE_STOPS[tourId];
    const existingIds = new Set(plan.sel.map((s) => s.id));
    const sel = [
      ...plan.sel,
      ...stops.filter((id) => !existingIds.has(id)).map((id) => ({ id })),
    ];

    let duration = plan.duration;
    if (tourId === 'full-day-istanbul') duration = 6;
    if (tourId === 'half-day-istanbul' && plan.sel.length === 0) duration = 3;
    if (plan.sel.length === 0 && tourId !== 'full-day-istanbul') duration = 3;

    const guests = Math.min(8, Math.max(1, meta.people || 2));
    const totals = builderTotals(sel, duration, plan.extras, plan.foodPkg, guests);
    // If the route does not fit the current 3 hours, open the builder
    // at 6 hours instead of stranding the guest on the route page.
    // The builder still lets them remove stops and switch back, and
    // it shows its own over-time warning if even 6 hours is full.
    if (totals.visitMinutes > duration * 60 && duration === 3) duration = 6;
    setPlan({
      ...plan,
      duration,
      startTime: duration === 3 && plan.startTime === '10.00' ? '' : plan.startTime,
      sel,
      guideOnly: false,
    });
    router.push(`/${locale}#builder`);
  }

  return (
    <div>
      <p className="tb-note">{routeGuidanceText(locale, guideFees)}</p>
      <div className="book-actions">
        <button type="button" className="bk-primary-btn" onClick={openBuilder}>
          {ROUTE_CTA[locale]}
        </button>
      </div>
    </div>
  );
}
