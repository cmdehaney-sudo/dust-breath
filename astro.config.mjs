import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL in Vercel to your real domain, e.g. https://dustandbreath.com
export default defineConfig({
  site: process.env.SITE_URL || 'https://dustandbreath.com',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (p) => !p.includes('/preview') })],
});
