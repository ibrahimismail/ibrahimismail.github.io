// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://ibrahimismail.dev',

  integrations: [sitemap()],

  build: {
    assets: 'assets',
    // /404.html rather than /404/index.html. The default makes Cloudflare redirect every
    // link without a trailing slash, costing a round trip on each navigation.
    format: 'file',
  },
});
