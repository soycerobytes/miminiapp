const files = import.meta.glob<string>('/public/brand/*/icon.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** The icon's own markup without its title, or null when it is not inlined. */
export function inlineIcon(icon: string | undefined): string | null {
  if (!icon?.endsWith('.svg')) return null;
  const raw = files[`/public${icon}`];
  if (!raw?.trimStart().startsWith('<svg')) return null;
  return raw
    .replace(/<title>[\s\S]*?<\/title>\s*/u, '')
    .replace(/^\s*<svg\b/u, '<svg aria-hidden="true" focusable="false"');
}
