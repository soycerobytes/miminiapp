import {
  institutionalPages,
  institutionalPath,
  type InstitutionalPageId,
  type Locale,
} from './locales';

export type Inline =
  | { kind: 'text'; text: string }
  | { kind: 'strong'; text: string }
  | { kind: 'code'; text: string }
  | { kind: 'pending'; text: string }
  | { kind: 'link'; text: string; href: string; external: boolean };

export type Block =
  | { kind: 'paragraph'; content: Inline[] }
  | { kind: 'list'; items: Inline[][] }
  | { kind: 'table'; name: string };

const inlinePattern =
  /\*\*(.+?)\*\*|`([^`]+)`|(\[(?:PENDIENTE|PENDING)(?::[^\]]*)?\])(?!\()|\[([^\]]+)\]\(([^)\s]+)\)/g;

const tablePattern = /^\{\{([a-z]+)\}\}$/;

function isInstitutionalPage(value: string): value is InstitutionalPageId {
  return Object.hasOwn(institutionalPages, value);
}

export function resolveHref(
  href: string,
  locale: Locale,
): { href: string; external: boolean } {
  if (href.startsWith('page:')) {
    const page = href.slice('page:'.length);
    if (!isInstitutionalPage(page))
      throw new Error(`Unknown institutional page: ${href}`);
    return { href: institutionalPath(locale, page), external: false };
  }
  if (href.startsWith('/') && !href.startsWith('//'))
    return { href, external: false };
  if (href.startsWith('https://')) return { href, external: true };
  throw new Error(`Unsupported link: ${href}`);
}

export function parseInline(text: string, locale: Locale): Inline[] {
  const tokens: Inline[] = [];
  let last = 0;
  for (const match of text.matchAll(inlinePattern)) {
    const index = match.index;
    if (index > last)
      tokens.push({ kind: 'text', text: text.slice(last, index) });
    const [, strong, code, pending, label, href] = match;
    if (strong !== undefined) tokens.push({ kind: 'strong', text: strong });
    else if (code !== undefined) tokens.push({ kind: 'code', text: code });
    else if (pending !== undefined)
      tokens.push({ kind: 'pending', text: pending });
    else if (label !== undefined && href !== undefined)
      tokens.push({ kind: 'link', text: label, ...resolveHref(href, locale) });
    last = index + match[0].length;
  }
  if (last < text.length) tokens.push({ kind: 'text', text: text.slice(last) });
  return tokens;
}

export function parseBlocks(
  body: readonly string[],
  locale: Locale,
  tables: readonly string[] = [],
): Block[] {
  const blocks: Block[] = [];
  for (const entry of body) {
    const table = tablePattern.exec(entry);
    if (table) {
      const name = table[1] ?? '';
      if (!tables.includes(name)) throw new Error(`Unknown table: ${entry}`);
      blocks.push({ kind: 'table', name });
      continue;
    }
    if (entry.startsWith('- ')) {
      const item = parseInline(entry.slice(2), locale);
      const previous = blocks.at(-1);
      if (previous?.kind === 'list') previous.items.push(item);
      else blocks.push({ kind: 'list', items: [item] });
      continue;
    }
    blocks.push({ kind: 'paragraph', content: parseInline(entry, locale) });
  }
  return blocks;
}

export function hasPending(text: string): boolean {
  return /\[(?:PENDIENTE|PENDING)(?::[^\]]*)?\](?!\()/.test(text);
}
