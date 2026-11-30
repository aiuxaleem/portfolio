/* robots.txt: everything may be crawled; the sitemap is named. Pages that must stay out of search carry a noindex tag.
   Search and AI crawlers are named one by one and welcomed (task 8 of the owner's programme, 29 November 2026, L-104): the
   wildcard already allows them, but a site that names them says it wants to be read, and the comment points an agent to
   /llms.txt and /llms-full.txt. The admin area and the API answer only the owner and are kept out. */
import type { APIRoute } from 'astro';

const AGENTS = ['Googlebot', 'Bingbot', 'DuckDuckBot', 'Applebot', 'Applebot-Extended', 'Google-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'CCBot', 'Meta-ExternalAgent', 'cohere-ai', 'MistralAI-User'];

export const GET: APIRoute = ({ site }) => {
  const at = (p: string) => new URL(p, site).href;
  const keepOut = 'Disallow: /admin\nDisallow: /api/\nDisallow: /keystatic';
  const lines = [
    `# ${at('/')}: the portfolio of Mohammad Abdul Aleem, Lead AI Product Designer.`,
    `# For AI agents and answer engines: an index of the site at ${at('/llms.txt')} and its full text at ${at('/llms-full.txt')}.`,
    '',
    ...AGENTS.flatMap(a => [`User-agent: ${a}`, 'Allow: /', keepOut, '']),
    'User-agent: *',
    'Allow: /',
    keepOut,
    '',
    `Sitemap: ${at('sitemap-index.xml')}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
