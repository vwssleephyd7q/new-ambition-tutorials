function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatInline(text: string): string {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

/**
 * Converts simple Markdown (headings, paragraphs, bullet lists, bold)
 * from CMS rich-text fields into clean semantic HTML.
 */
export function renderSimpleMarkdown(md: string): string {
  const lines = (md || '').replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let inList = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      continue;
    }

    if (line.startsWith('### ')) {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      out.push(`<h3 class="text-base sm:text-lg font-bold text-[var(--nat-ink)] mt-5 mb-2">${formatInline(line.slice(4))}</h3>`);
      continue;
    }

    if (line.startsWith('## ')) {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      out.push(`<h2 class="text-lg sm:text-xl font-bold text-[var(--nat-ink)] mt-6 mb-2.5">${formatInline(line.slice(3))}</h2>`);
      continue;
    }

    if (line.startsWith('- ')) {
      if (!inList) {
        out.push('<ul class="list-disc pl-5 space-y-1.5 text-[var(--nat-ink)]">');
        inList = true;
      }
      out.push(`<li class="leading-[1.65]">${formatInline(line.slice(2))}</li>`);
      continue;
    }

    if (inList) {
      out.push('</ul>');
      inList = false;
    }
    out.push(`<p class="text-[var(--nat-ink)] leading-[1.7] mb-3">${formatInline(line)}</p>`);
  }

  if (inList) {
    out.push('</ul>');
  }

  return out.join('\n');
}
