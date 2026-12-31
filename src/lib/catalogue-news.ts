interface Dated {
  readonly slug: string;
  readonly publishedAt?: string;
}

/** The latest `publishedAt`; on a tie, the first in the registry. */
export function newestApp(apps: readonly Dated[]): string | null {
  let latest: Dated | undefined;
  for (const app of apps)
    if (app.publishedAt && app.publishedAt > (latest?.publishedAt ?? ''))
      latest = app;
  return latest?.slug ?? null;
}

/** The newest app first; the rest keep the registry's order. */
export function featureNewest<T extends Dated>(
  apps: readonly T[],
): { readonly apps: readonly T[]; readonly newest: string | null } {
  const newest = newestApp(apps);
  return {
    apps: [
      ...apps.filter((app) => app.slug === newest),
      ...apps.filter((app) => app.slug !== newest),
    ],
    newest,
  };
}
