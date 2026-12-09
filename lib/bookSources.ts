export interface BookSource {
  label: string;
  bagian: string;
  halaman: [number, number];
}

const MAX_SOURCES = 3;

function isPage(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0;
}

/** Keep only well-formed entries; the server payload is never trusted as-is. */
export function parseBookSources(raw: unknown): BookSource[] {
  if (!Array.isArray(raw)) return [];
  const out: BookSource[] = [];
  for (const item of raw) {
    if (typeof item !== 'object' || item === null) continue;
    const { label, bagian, halaman } = item as Record<string, unknown>;
    if (typeof label !== 'string' || !label.trim()) continue;
    if (typeof bagian !== 'string' || !bagian.trim()) continue;
    if (!Array.isArray(halaman) || halaman.length !== 2) continue;
    const [from, to] = halaman;
    if (!isPage(from) || !isPage(to) || to < from) continue;
    out.push({ label: label.trim(), bagian: bagian.trim(), halaman: [from, to] });
    if (out.length === MAX_SOURCES) break;
  }
  return out;
}

export function formatPages([from, to]: [number, number]): string {
  return from === to ? `halaman ${from}` : `halaman ${from}–${to}`;
}
