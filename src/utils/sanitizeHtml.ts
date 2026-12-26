/**
 * Zero-jsdom isomorphic HTML sanitizer for CMS-authored content.
 *
 * Works identically in Vercel Serverless Node.js, Edge, and browsers without
 * pulling in jsdom (which breaks Next.js/Turbopack serverless bundles).
 */

const ALLOWED_TAGS = new Set([
  'p',
  'br',
  'strong',
  'b',
  'em',
  'i',
  'u',
  's',
  'del',
  'code',
  'pre',
  'blockquote',
  'ul',
  'ol',
  'li',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'a',
  'span',
  'div',
  'hr',
  'img',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'figure',
  'figcaption',
]);

const ALLOWED_ATTRS = new Set([
  'href',
  'src',
  'alt',
  'title',
  'class',
  'target',
  'rel',
  'width',
  'height',
  'data-callout',
]);

const SAFE_URL_SCHEME = /^(https?:|mailto:|tel:|\/|#)/i;

function sanitizeAttributes(rawAttrs: string): string {
  if (!rawAttrs.trim()) return '';
  const kept: string[] = [];
  const attrRegex = /([a-zA-Z0-9:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match: RegExpExecArray | null;

  while ((match = attrRegex.exec(rawAttrs)) !== null) {
    const name = match[1].toLowerCase();
    const value = match[2] ?? match[3] ?? match[4] ?? '';

    if (name.startsWith('on') || !ALLOWED_ATTRS.has(name)) {
      continue;
    }

    if (name === 'href' || name === 'src') {
      const normalized = value.replace(/[\u0000-\u0020]+/g, '').trim();
      if (!normalized || !SAFE_URL_SCHEME.test(normalized)) {
        continue;
      }
      const escaped = value.replace(/"/g, '&quot;');
      kept.push(`${name}="${escaped}"`);
      continue;
    }

    const escaped = value.replace(/"/g, '&quot;');
    kept.push(`${name}="${escaped}"`);
  }

  return kept.length ? ` ${kept.join(' ')}` : '';
}

export function sanitizeHtml(input?: string | null): string {
  if (!input) return '';

  // 1. Remove dangerous container elements and their inner contents
  let cleaned = input.replace(
    /<\s*(script|style|iframe|object|embed|svg|math|noscript|template)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi,
    '',
  );

  // 2. Remove HTML comments
  cleaned = cleaned.replace(/<!--[\s\S]*?-->/g, '');

  // 3. Filter remaining HTML tags against strict allowlist
  cleaned = cleaned.replace(
    /<\s*(\/?)\s*([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)\s*>/g,
    (_, closing: string, rawTag: string, rawAttrs: string, selfClose: string) => {
      const tag = rawTag.toLowerCase();
      if (!ALLOWED_TAGS.has(tag)) {
        return '';
      }
      if (closing) {
        return `</${tag}>`;
      }
      const attrs = sanitizeAttributes(rawAttrs);
      const suffix = selfClose || tag === 'br' || tag === 'hr' || tag === 'img' ? ' /' : '';
      return `<${tag}${attrs}${suffix}>`;
    },
  );

  return cleaned;
}

export function stripHtmlTags(input?: string | null): string {
  if (!input) return '';
  return input
    .replace(/<\s*(script|style)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/<[^>]+>/g, '');
}
