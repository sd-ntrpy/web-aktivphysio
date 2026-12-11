import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.aktivphysio-guestrow.de',
  output: 'static',
  build: { format: 'file' },
});
