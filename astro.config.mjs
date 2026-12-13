import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.ASTRO_SITE_URL || 'https://www.aktivphysio-guestrow.de',
  base: process.env.ASTRO_BASE_PATH || '/',
  output: 'static',
  build: { format: 'file' },
});
