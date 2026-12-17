import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL in Vercel to your real domain, e.g. https://dustandbreath.com
export default defineConfig({
  site: process.env.SITE_URL || 'https://dustandbreath.co.uk',
  // Only set for a sub-path host such as GitHub Pages (/dust-breath). Leave unset on your own domain.
  base: process.env.BASE_PATH || undefined,
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (p) => !p.includes('/preview') })],
});
