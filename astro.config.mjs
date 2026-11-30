// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
    // Public URL of the site: used for canonical links, Open Graph URLs and the sitemap
    site: 'https://fretfromsokteam.vercel.app',
    // Match the internal links (/docs, not /docs/) so canonical URLs and the sitemap agree
    trailingSlash: 'never',
    // Astro 7 defaults to JSX whitespace rules, which drop the space between
    // text and a link on the next line; keep the lossless Astro 6 behavior.
    compressHTML: true,
    // Each page lists its translations (xhtml:link), as the hreflang tags do.
    integrations: [
        sitemap({
            i18n: {
                defaultLocale: 'en',
                locales: { en: 'en', fr: 'fr', de: 'de', es: 'es', it: 'it', pl: 'pl', pt: 'pt-PT', ru: 'ru' },
            },
        }),
    ],
    vite: {
        plugins: [tailwindcss()],
    },
});
