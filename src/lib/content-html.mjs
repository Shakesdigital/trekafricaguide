import { affiliateExternalUrl } from './booking.mjs';
import sanitizeHtml from 'sanitize-html';

export function safeExternalUrl(value) {
  try {
    const url = new URL(String(value || ''));
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch { return ''; }
}

function safeImageUrl(value) {
  const raw = String(value || '').trim();
  if (raw.startsWith('/') && !raw.startsWith('//') && !raw.includes('\\') && !/[\u0000-\u001f]/.test(raw)) return raw;
  return safeExternalUrl(raw);
}

const ALLOWED_TAGS = [
  'p',
  'br',
  'strong',
  'em',
  'b',
  'i',
  'u',
  'ul',
  'ol',
  'li',
  'h2',
  'h3',
  'blockquote',
  'a',
];

export function sanitizeRichText(value, { allowImages = false } = {}) {
  if (!value) return '';

  let imageCount = 0;
  return sanitizeHtml(String(value), {
    allowedTags: allowImages ? [...ALLOWED_TAGS, 'img', 'figure', 'figcaption'] : ALLOWED_TAGS,
    allowedAttributes: {
      a: ['href', 'target', 'rel'],
      img: ['src', 'alt', 'loading', 'decoding'],
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: { img: ['http', 'https'] },
    exclusiveFilter: (frame) => frame.tag === 'img' && (!safeImageUrl(frame.attribs.src) || ++imageCount > 17),
    transformTags: {
      img: (tagName, attribs) => ({ tagName, attribs: { src: safeImageUrl(attribs.src), alt: attribs.alt || '', loading: 'lazy', decoding: 'async' } }),
      a: (tagName, attribs) => {
        if (!isAllowedHref(attribs.href)) return { tagName, attribs: {} };
        const original = attribs.href;
        const href = affiliateExternalUrl(original);
        if (!href) {
          const parsed = new URL(original, 'https://trekafricaguide.com');
          if (parsed.origin !== 'https://trekafricaguide.com' && parsed.protocol !== 'mailto:') return { tagName, attribs: {} };
        }
        const resolved = href || original;
        const sponsored = resolved.includes('stay22.com/allez/') || resolved.includes('.tpk.lv/');
        return {
          tagName,
          attribs: {
            href: resolved,
            target: '_blank',
            rel: sponsored ? 'nofollow sponsored noopener noreferrer' : 'noopener noreferrer',
          },
        };
      },
    },
  });
}

export function plainText(value) {
  return sanitizeHtml(String(value || ''), {
    allowedTags: [],
    allowedAttributes: {},
    textFilter: (text) => text.replace(/\s+/g, ' '),
  }).trim();
}

function isAllowedHref(value) {
  try {
    const url = new URL(String(value), 'https://trekafricaguide.com');
    return ['http:', 'https:', 'mailto:'].includes(url.protocol);
  } catch {
    return false;
  }
}
