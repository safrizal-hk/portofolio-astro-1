// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sanity from '@sanity/astro';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  build: {
    inlineStylesheets: 'always',
  },
  image: {
    domains: ['cdn.sanity.io'],
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sanity({
    projectId: process.env.PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID || 'bo4u2sgn',
    dataset: process.env.PUBLIC_SANITY_DATASET || process.env.SANITY_DATASET || 'production',
    useCdn: false,
    apiVersion: '2023-05-03',
    studioBasePath: '/admin',
    studioRouterHistory: 'hash',
    injectTypes: true,
  }), react()],
});