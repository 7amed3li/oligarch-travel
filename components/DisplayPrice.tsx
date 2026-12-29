'use client';
import { useCart } from './CartProvider';
import type { DispCur } from '@/lib/cart';

// Tour-page price in the guest's chosen display currency. The server
// prerenders the EUR string (and passes every currency's string,
// computed from the same price data); after mount this swaps to the
// currency picked in the header. Reading the oligarch_cur cookie on
// the server forced the tour page to render dynamically.
export default function DisplayPrice({
  variants,
}: {
  variants: Record<DispCur, string>;
}) {
  const { currency } = useCart();
  return <>{variants[currency] ?? variants.EUR}</>;
}
