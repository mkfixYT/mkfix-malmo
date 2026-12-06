// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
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
    integrations: [
        sitemap({
            filter: (page) => {
                return (
                    !page.includes('/tack') &&
                    !page.includes('/tracker') &&
                    !page.includes('/affiliate') &&
                    !page.includes('/admin')
                );
            },
            i18n: {
                defaultLocale: 'sv',
                locales: {
                    sv: 'sv',
                    en: 'en'
                }
            }
        }),
        {
            name: 'sitemap-xml-alias',
            hooks: {
                'astro:build:done': async ({ dir }) => {
                    const fs = await import('node:fs/promises');
                    const path = await import('node:path');
                    const { fileURLToPath } = await import('node:url');
                    const distDir = fileURLToPath(dir);
                    try {
                        const indexXml = path.join(distDir, 'sitemap-index.xml');
                        const aliasXml = path.join(distDir, 'sitemap.xml');
                        await fs.copyFile(indexXml, aliasXml);
                    } catch (e) {
                        console.error('Failed to copy sitemap-index.xml to sitemap.xml:', e);
                    }
                }
            }
        },
        Compress()
    ]
});
