// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://ibrahimismail.dev',

  integrations: [
    sitemap(),
    // The printable CV lives at src/pages/_cv.astro. Astro never routes `_` files on its own,
    // so this mounts it at /cv during `astro dev` only: print it from there to make the PDF.
    // Production builds never see it.
    {
      name: 'cv-print-route',
      hooks: {
        'astro:config:setup': ({ command, injectRoute }) => {
          if (command === 'dev') {
            injectRoute({ pattern: '/cv', entrypoint: './src/pages/_cv.astro' });
          }
        },
      },
    },
  ],

  build: {
    assets: 'assets',
    // /404.html rather than /404/index.html. The default makes Cloudflare redirect every
    // link without a trailing slash, costing a round trip on each navigation.
    format: 'file',
  },
});
