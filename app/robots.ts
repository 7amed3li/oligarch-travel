import type { MetadataRoute } from 'next';

const DISALLOW = ['/admin', '/api/', '/design-board'];

// AI answer/search crawlers are explicitly welcome (checklist item 9):
// blocking e.g. OAI-SearchBot would silently exclude the site from
// ChatGPT search answers; GPTBot/ClaudeBot/PerplexityBot feed the other
// AI engines. They get the same public access as every other agent.
const AI_AND_SEARCH_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'PerplexityBot',
  'ClaudeBot',
  'Google-Extended',
  'Googlebot',
  'bingbot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      { userAgent: AI_AND_SEARCH_BOTS, allow: '/', disallow: DISALLOW },
    ],
    sitemap: [
      'https://www.byzist.com/sitemap.xml',
      'https://www.byzist.com/image-sitemap.xml',
    ],
    host: 'https://www.byzist.com',
  };
}
