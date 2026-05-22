// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.SITE_URL ?? process.env.URL ?? 'https://cinematic-story.netlify.app';

export default defineConfig({
  site,
  integrations: [sitemap()],
  vite: {
    // @ts-ignore - Vite type mismatch between Astro and @tailwindcss/vite
    plugins: [tailwindcss()]
  }
});
