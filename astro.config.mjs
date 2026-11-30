import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://trekafricaguide.com',
  output: 'server',
  adapter: cloudflare({
    platformProxy: { enabled: true },
  }),
  outDir: './dist',
  publicDir: './public',
  trailingSlash: 'never',
  integrations: [
    sitemap(),
  ],
  vite: {
    ssr: {
      external: ['node:fs/promises', 'node:path', 'node:child_process', 'node:util'],
    },
  },
});