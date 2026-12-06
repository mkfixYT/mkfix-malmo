// src/i18n/config.ts

export type Locale = 'sv' | 'en';

export const DEFAULT_LOCALE: Locale = 'sv';
export const LOCALES: readonly Locale[] = ['sv', 'en'] as const;
export const LANG_STORAGE_KEY = 'mkfix_lang';

/**
 * Routes that intentionally stay outside the global sv/en routing and auto-redirect.
 * - /affiliate/ has its own country/language switcher in src/pages/affiliate.astro
 * - /tracker/ is an internal noindex utility
 * - /admin/ is an internal noindex product admin utility
 */
export const EXCLUDED_PREFIXES = ['/affiliate', '/tracker', '/admin'] as const;

const enPageModules = import.meta.glob('/src/pages/en/**/*.astro');

const staticEnPaths = new Set<string>();
const dynamicEnPrefixes: string[] = [];

for (const filePath of Object.keys(enPageModules)) {
  // "/src/pages/en/index.astro" -> "/en/"
  // "/src/pages/en/tjanster/tmr-sticks.astro" -> "/en/tjanster/tmr-sticks/"
  // "/src/pages/en/produkter/[slug].astro" -> dynamic prefix "/en/produkter/"
  let route = filePath.replace(/^\/src\/pages/, '').replace(/\.astro$/, '');
  if (route.endsWith('/index')) {
    route = route.slice(0, -'index'.length);
  }
  if (route.includes('[')) {
    const prefix = route.slice(0, route.indexOf('['));
    dynamicEnPrefixes.push(prefix.endsWith('/') ? prefix : `${prefix}/`);
  } else {
    staticEnPaths.add(route.endsWith('/') ? route : `${route}/`);
  }
}

export function isExcludedFromI18n(pathname: string): boolean {
  const clean = stripLocalePrefix(pathname);
  return EXCLUDED_PREFIXES.some(
    (prefix) => clean === prefix || clean.startsWith(`${prefix}/`)
  );
}

export function getLangFromUrl(url: URL): Locale {
  const { pathname } = url;
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return 'en';
  }
  return DEFAULT_LOCALE;
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === '/en' || pathname === '/en/') {
    return '/';
  }
  if (pathname.startsWith('/en/')) {
    return pathname.slice(3);
  }
  return pathname || '/';
}

export function ensureTrailingSlash(path: string): string {
  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const withoutHash = hashIndex >= 0 ? path.slice(0, hashIndex) : path;

  const queryIndex = withoutHash.indexOf('?');
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex) : '';
  let pathname = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;

  if (!pathname) pathname = '/';

  const lastSegment = pathname.split('/').pop() || '';
  if (!pathname.endsWith('/') && !lastSegment.includes('.')) {
    pathname = `${pathname}/`;
  }

  return `${pathname}${query}${hash}`;
}

/**
 * Returns true if an English route file exists in src/pages/en/ for the given pathname.
 * During incremental rollout (Phases 1-5), this prevents broken hreflang links and 404 auto-redirects.
 */
export function hasEnglishPage(pathname: string): boolean {
  if (isExcludedFromI18n(pathname)) return false;

  const cleanPath = ensureTrailingSlash(stripLocalePrefix(pathname)).split(/[?#]/)[0];
  const enPath = cleanPath === '/' ? '/en/' : `/en${cleanPath}`;

  if (staticEnPaths.has(enPath)) return true;
  return dynamicEnPrefixes.some(
    (prefix) => enPath.startsWith(prefix) && enPath.length > prefix.length
  );
}

export function getLocalizedPath(path: string, lang: Locale): string {
  if (
    !path ||
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    path.startsWith('sms:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const withoutHash = hashIndex >= 0 ? path.slice(0, hashIndex) : path;

  const queryIndex = withoutHash.indexOf('?');
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex) : '';
  const rawPathname = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;

  const cleanPathname = stripLocalePrefix(rawPathname.startsWith('/') ? rawPathname : `/${rawPathname}`);

  if (isExcludedFromI18n(cleanPathname)) {
    return ensureTrailingSlash(`${cleanPathname}${query}${hash}`);
  }

  if (lang === 'en') {
    const enPathname = cleanPathname === '/' ? '/en/' : `/en${cleanPathname}`;
    return ensureTrailingSlash(`${enPathname}${query}${hash}`);
  }

  return ensureTrailingSlash(`${cleanPathname}${query}${hash}`);
}

export function getAlternatePath(pathname: string, targetLang: Locale): string {
  if (targetLang === 'en' && !hasEnglishPage(pathname)) {
    return getLocalizedPath(pathname, 'sv');
  }
  return getLocalizedPath(pathname, targetLang);
}
