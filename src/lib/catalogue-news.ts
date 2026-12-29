export const NEW_FOR_DAYS = 30;

export interface NewApp {
  readonly slug: string;
  /** First calendar day (UTC) on which the app is no longer new. */
  readonly until: string;
}

interface Dated {
  readonly slug: string;
  readonly publishedAt?: string;
}

export function newestApp(
  apps: readonly Dated[],
  now: Date = new Date(),
): NewApp | null {
  let latest: (Dated & { publishedAt: string }) | undefined;
  for (const app of apps)
    if (app.publishedAt && (!latest || app.publishedAt > latest.publishedAt))
      latest = { ...app, publishedAt: app.publishedAt };
  if (!latest) return null;
  const end = new Date(`${latest.publishedAt}T00:00:00Z`);
  end.setUTCDate(end.getUTCDate() + NEW_FOR_DAYS);
  const until = end.toISOString().slice(0, 10);
  return now.getTime() < end.getTime() ? { slug: latest.slug, until } : null;
}

/** The new app first; the rest keep the registry's order. */
export function featureNewest<T extends Dated>(
  apps: readonly T[],
  now?: Date,
): { readonly apps: readonly T[]; readonly newApp: NewApp | null } {
  const newApp = newestApp(apps, now);
  if (!newApp) return { apps, newApp };
  return {
    apps: [
      ...apps.filter((app) => app.slug === newApp.slug),
      ...apps.filter((app) => app.slug !== newApp.slug),
    ],
    newApp,
  };
}
