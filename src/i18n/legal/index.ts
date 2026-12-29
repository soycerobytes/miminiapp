import { es } from './es';
import { en } from './en';
import type { LegalCopy } from './types';
import type { Locale } from '../../lib/locales';
import { validateTranslationParity } from '../validation';

export const legal: Record<Locale, LegalCopy> = { es, en };

// Run during prerender as well as tests; incomplete copy must fail the build.
validateTranslationParity(legal.es, legal.en);

export function getLegal(locale: Locale): LegalCopy {
  return legal[locale];
}

export const publishedStorageKeys = Object.keys(es.privacy.storage.entries);
