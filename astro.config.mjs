import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';

import {siteSettings} from './config/site.mjs';
const settings=siteSettings();

export default defineConfig({
  site: settings.site,
  base: settings.base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [mdx()],
  vite: { plugins: [tailwindcss()], define: { 'import.meta.env.ALLOW_INDEXING': JSON.stringify(settings.indexing) } },
  i18n: { defaultLocale: 'en', locales: ['en', 'ar'], routing: { prefixDefaultLocale: false } },
  devToolbar: { enabled: false },
});
