import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BYZIST: Private Istanbul Tours',
    short_name: 'BYZIST',
    description:
      'Private guided tours of Istanbul with licensed guide Ergin Karakoyun. Build your own programme, priced per group.',
    start_url: '/en',
    display: 'standalone',
    background_color: '#1A2B49',
    theme_color: '#1A2B49',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
