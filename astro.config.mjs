// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { wikilinks } from './src/lib/wikilinks.mjs';
import { callouts } from './src/lib/callouts.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://msquintana.com',
  integrations: [
    // sitemap-index.xml for Google Search Console, with en/es alternates per page
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', es: 'es' },
      },
    }),
  ],
  // English lives at "/", Spanish at "/es/"
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    // Astro's default Markdown processor, plus Obsidian wikilinks (![[img]], [[note]]) and callouts (> [!note])
    processor: satteri({ mdastPlugins: [wikilinks], hastPlugins: [callouts] }),
    // Mermaid blocks are drawn as diagrams in the browser (src/scripts/mermaid.ts), not highlighted
    syntaxHighlight: { type: 'shiki', excludeLangs: ['math', 'mermaid'] },
    shikiConfig: {
      // Tema oscuro sobrio para lectura monocromática
      theme: 'min-dark',
      wrap: false,
      langAlias: {
        gitignore: 'txt',
      },
    },
  },
  // Emit external script files so strict `script-src 'self'` CSP in public/_headers works without 'unsafe-inline'
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
