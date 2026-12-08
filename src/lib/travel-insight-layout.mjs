import { plainText, sanitizeRichText } from './content-html.mjs';

function headingId(value, used) {
  const base = plainText(value)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&(?:amp|#38);/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section';
  let id = base;
  let suffix = 2;
  while (used.has(id)) id = \`${base}-${suffix++}\`;
  used.add(id);
  return id;
}

export function prepareTravelInsightBody(value) {
  let html = sanitizeRichText(value, { allowImages: true });
  const images = [];

  html = html.replace(/<figure\b[^>]*>[\s\S]*?<\/figure>|<img\b[^>]*\/?>/gi, (block) => {
    images.push(/^<img\b/i.test(block) ? \`<figure>${block}</figure>\` : block);
    return '';
  }).replace(/<p\b[^>]*>\s*<\/p>/gi, '');

  const headings = [];
  const usedIds = new Set();
  html = html.replace(/<h([23])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (match, level, content) => {
    const title = plainText(content);
    if (!title) return match;
    const id = headingId(title, usedIds);
    headings.push({ id, title, level: Number(level) });
    return \`<h${level} id="${id}" tabindex="-1">${content}</h${level}>\`;
  });

  const paragraphCount = (html.match(/<\/p>/gi) || []).length;
  if (images.length && paragraphCount) {
    const insertions = new Map();
    images.forEach((image, index) => {
      const paragraph = Math.min(
        paragraphCount,
        Math.max(1, Math.round(((index + 1) * paragraphCount) / (images.length + 1))),
      );
      insertions.set(paragraph, [...(insertions.get(paragraph) || []), image]);
    });

    let paragraph = 0;
    html = html.replace(/<\/p>/gi, (closingTag) => {
      paragraph += 1;
      return closingTag + (insertions.get(paragraph) || []).join('');
    });
  } else if (images.length) {
    html += images.join('');
  }

  return { html, headings };
}
