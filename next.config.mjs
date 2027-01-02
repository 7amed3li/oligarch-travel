/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    const locales = ['en', 'de', 'zh', 'tr', 'ru', 'fr'];
    const rules = [
      { source: '/contact', destination: '/en/booking', permanent: true },
      { source: '/iletisim', destination: '/tr/booking', permanent: true },
      { source: '/about', destination: '/en/guide', permanent: true },
      { source: '/hakkimizda', destination: '/tr/guide', permanent: true },
      { source: '/tours', destination: '/en', permanent: true },
      { source: '/turlar', destination: '/tr', permanent: true },
      { source: '/guide', destination: '/en/guide', permanent: true },
      { source: '/booking', destination: '/en/booking', permanent: true },
      { source: '/plan', destination: '/en', permanent: true },
      { source: '/discover-istanbul', destination: '/en/discover-istanbul', permanent: true },
      { source: '/discover', destination: '/en/discover-istanbul', permanent: true },
    ];
    for (const l of locales) {
      rules.push(
        { source: `/${l}/contact`, destination: `/${l}/booking`, permanent: true },
        { source: `/${l}/about`, destination: `/${l}/guide`, permanent: true },
        { source: `/${l}/tours`, destination: `/${l}`, permanent: true },
        { source: `/${l}/plan`, destination: `/${l}`, permanent: true },
        { source: `/${l}/discover`, destination: `/${l}/discover-istanbul`, permanent: true },
        // Renamed tour slug: Bing AI cited the old zh URL on 23 Dec 2026 while it 404s.
        { source: `/${l}/tours/bosphorus-cruise-sunset`, destination: `/${l}/tours/bosphorus-yacht`, permanent: true },
        // Bing AI cited-page label /{locale}/tours/chinese 404s (seen 1 Jan 2027); real page is the chinese-speaking-guide.
        { source: `/${l}/tours/chinese`, destination: `/${l}/istanbul-chinese-speaking-guide`, permanent: true },
        { source: `/${l}/prices`, destination: `/${l}/how-much-does-a-private-tour-guide-in-istanbul-cost`, permanent: true },
        { source: `/${l}/private-tour`, destination: `/${l}`, permanent: true },
      );
    }
    rules.push(
      { source: '/tr/iletisim', destination: '/tr/booking', permanent: true },
      { source: '/tr/hakkimizda', destination: '/tr/guide', permanent: true },
      { source: '/tr/turlar', destination: '/tr', permanent: true },
    );
    return rules;
  },
  async headers() {
    return [
      {
        source: '/img/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/icon.svg',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
