import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.ASTRO_SITE_URL || 'https://www.aktivphysio-guestrow.de',
  base: process.env.ASTRO_BASE_PATH || '/',
  output: 'static',
  markdown: { processor: satteri({ features: { gfm: false, smartPunctuation: false } }) },
  build: { format: 'file' },
});
