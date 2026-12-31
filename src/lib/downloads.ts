/* A file offered for download from a project or a case study (L-150): its kind and size, read from the file in public/ when the
   page is built, so the words beside the button are never typed by hand and never go stale when the file is printed again.
   A file that is not there gives nothing, and the page then leaves the button out: a dead link is never published. */
import { statSync } from 'node:fs';
import { join } from 'node:path';

const KINDS: Record<string, { short: string; spoken: string }> = {
  pdf: { short: 'PDF', spoken: 'a PDF file' },
  zip: { short: 'ZIP', spoken: 'a zip file' },
  md: { short: 'Markdown', spoken: 'a Markdown file' },
  csv: { short: 'CSV', spoken: 'a CSV file' },
  txt: { short: 'Text', spoken: 'a text file' },
};

/** 87,038 bytes is "85 KB" and 6,206,432 bytes "5.9 MB": the units a browser's own download list uses (1,024 to a step). */
export const sizeLabel = (bytes: number): string => {
  if (bytes < 1024) return `${bytes}\u00A0B`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))}\u00A0KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)}\u00A0MB`;
};

export interface FileFacts { short: string; spoken: string; size: string; name: string }

export function fileFacts(file: string): FileFacts | undefined {
  const name = file.split('/').pop() || '';
  const ext = (/\.([a-z0-9]+)$/i.exec(name)?.[1] || '').toLowerCase();
  if (!file.startsWith('/') || file.includes('..') || !ext) return undefined;
  try {
    const stat = statSync(join(process.cwd(), 'public', ...file.split('/').filter(Boolean)));
    if (!stat.isFile()) return undefined;
    const kind = KINDS[ext] || { short: ext.toUpperCase(), spoken: `a .${ext} file` };
    return { ...kind, size: sizeLabel(stat.size), name };
  } catch {
    return undefined;
  }
}
