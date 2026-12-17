// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://inversotech.pe',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
