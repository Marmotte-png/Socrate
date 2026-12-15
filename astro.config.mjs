// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://marmotte-png.github.io',
  base: '/socrate',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
