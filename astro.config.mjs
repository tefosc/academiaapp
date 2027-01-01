import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import actualizado from './src/data/actualizado.js';

export default defineConfig({
  site: 'https://academiaquest.app',
  output: 'static',
  build: {
    // El CSS de la landing va dentro del HTML: una petición menos que bloquea el primer pintado
    inlineStylesheets: 'always',
  },
  vite: {
    // Lo mismo con el JavaScript de la portada (unos 12 KB): así el agua sale junto con el texto
    build: { assetsInlineLimit: 24000 },
  },
  integrations: [
    sitemap({
      // Página funcional (flujo de recuperación de Supabase), no contenido indexable
      filter: (page) => !page.includes('/docs/reset-password'),
      serialize: (item) => ({ ...item, lastmod: actualizado[new URL(item.url).pathname] }),
    }),
  ],
});
