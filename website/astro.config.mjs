// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // GO-LIVE: switch to the real domain (https://www.overholtheating.com) and remove the noindex header in public/_headers
  site: 'https://overholt-heating-staging.rdoser13.workers.dev',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
