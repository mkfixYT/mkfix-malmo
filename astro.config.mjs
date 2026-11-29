// @ts-check
import { defineConfig } from 'astro/config';
import Compress from 'astro-compress';

// https://astro.build/config
export default defineConfig({
    site: 'https://mkfix.se',
    trailingSlash: 'always',
    i18n: {
        defaultLocale: 'sv',
        locales: ['sv', 'en'],
        routing: {
            prefixDefaultLocale: false
        }
    },
    integrations: [Compress()]
});
