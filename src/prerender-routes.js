import { TOOLS } from './config/tools.js'

/**
 * Indexable pages: prerendered to static HTML AND listed in sitemap.xml.
 * `lastmod` is always hardcoded — never derive it from the build date.
 */
export const sitemapRoutes = [
  { route: '/',               lastmod: '2026-12-01', priority: '1.0', changefreq: 'weekly'  },
  { route: '/privacy-policy', lastmod: '2026-12-01', priority: '0.3', changefreq: 'yearly'  },
  { route: '/terms',          lastmod: '2026-12-01', priority: '0.3', changefreq: 'yearly'  },
  { route: '/about',          lastmod: '2026-12-01', priority: '0.6', changefreq: 'yearly'  },
  { route: '/changelog',      lastmod: '2026-12-01', priority: '0.5', changefreq: 'weekly'  },
  // Article, not a tool: it used to be the Lora AI assistant and is kept at the
  // same URL so the links and the indexing it already has carry over.
  { route: '/ai',             lastmod: '2026-12-01', priority: '0.6', changefreq: 'monthly' },
  ...TOOLS.map(({ route, lastmod, priority }) => ({ route, lastmod, priority: priority ?? '0.8', changefreq: 'monthly' })),
]

/** Everything the prerender pass writes to disk. */
export const prerenderRoutes = sitemapRoutes.map(({ route }) => route)
