import type { MetadataRoute } from 'next';

const DISALLOW = ['/admin', '/api/', '/design-board'];

// AI answer/search crawlers are explicitly welcome (checklist item 9):
// blocking e.g. OAI-SearchBot would silently exclude the site from
// ChatGPT search answers; GPTBot/ClaudeBot/PerplexityBot feed the other
// AI engines. They get the same public access as every other agent.
// Wave 9 (theme 9, AI search visibility, katama.io engine table):
// Claude-SearchBot (Anthropic search, distinct from ClaudeBot),
// ChatGPT-User (ChatGPT real-time browse), Perplexity-User
// (Perplexity real-time fetch), Meta-WebIndexer (Meta AI search).
// Training crawlers: Hamed approved allowing GPTBot and ClaudeBot
// on 2026-12-10, so both stay explicitly allowed.
const AI_AND_SEARCH_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Google-Extended',
  'Googlebot',
  'bingbot',
  'Meta-WebIndexer',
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
