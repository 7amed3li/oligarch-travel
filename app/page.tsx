import { permanentRedirect } from 'next/navigation';

// Root URL consolidates onto the canonical English homepage.
// /en is the x-default, the sitemap homepage and the self-canonical
// English home. This route previously re-rendered the full English
// homepage with no canonical, no hreflang, no OG and no TravelAgency
// schema, so the bare domain competed with /en as a duplicate
// homepage and split the brand's signals (GEO item 20: the root
// gateway stays out of the index; a 308 achieves that exactly).
export default function RootPage() {
  permanentRedirect('/en');
}
