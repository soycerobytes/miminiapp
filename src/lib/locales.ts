export const locales = ['es', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'es';

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === 'string' && locales.some((locale) => locale === value)
  );
}

export function homePath(locale: Locale): string {
  return `/${locale}/`;
}

export function miniappPath(locale: Locale, slug: string): string {
  return `/${locale}/apps/${slug}/`;
}

export const institutionalPages = {
  privacy: { es: 'privacidad', en: 'privacy' },
  legal: { es: 'aviso-legal', en: 'legal-notice' },
  credits: { es: 'creditos', en: 'credits' },
} as const satisfies Record<string, Record<Locale, string>>;

export type InstitutionalPageId = keyof typeof institutionalPages;

export const institutionalPageIds = Object.keys(
  institutionalPages,
) as InstitutionalPageId[];

export function institutionalPath(
  locale: Locale,
  page: InstitutionalPageId,
): string {
  return `/${locale}/${institutionalPages[page][locale]}/`;
}

export function equivalentPath(
  locale: Locale,
  appSlug?: string,
  page?: InstitutionalPageId,
): string {
  if (appSlug) return miniappPath(locale, appSlug);
  return page ? institutionalPath(locale, page) : homePath(locale);
}
