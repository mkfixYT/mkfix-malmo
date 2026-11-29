// src/i18n/index.ts
import { DEFAULT_LOCALE, type Locale } from './config';
import { ui, type UiKey } from './ui';

export * from './config';
export { ui, type UiKey };

export function useTranslations(lang: Locale = DEFAULT_LOCALE) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui[DEFAULT_LOCALE][key];
  };
}
