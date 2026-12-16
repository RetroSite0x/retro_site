/**
 * Glyphsmith family data. Single source: the vendored kit in public/glyphsmith/
 * (family.json for chapters and the story copy, glyph.svg for the S).
 * The story copy (N.2 opening lines) is a draft awaiting the owner's approval:
 * change it in family.json, not here.
 */
// Both are inlined from public/glyphsmith/ at build time (see vite.config.ts `define`).
const familyJson = __GS_FAMILY__;
const glyphSvg = __GS_GLYPH_SVG__;

export interface FamilyEntry {
  chapter: number;
  numeral: string;
  chapterTitle: string;
  domain: string;
  url: string;
  site: string;
  workshop: string;
  role: string;
  accent: string;
  accentOnNight?: string;
  hub?: boolean;
  opening: string;
  openingFirst: string;
  mirrors?: string[];
}

export const FAMILY: readonly FamilyEntry[] = [...(familyJson as FamilyEntry[])].sort((a, b) => a.chapter - b.chapter);

/** This site. */
export const SITE_KEY = 'ann';
export const HERE: FamilyEntry = FAMILY.find((e) => e.site === SITE_KEY)!;

const idx = FAMILY.indexOf(HERE);
export const PREV: FamilyEntry | null = idx > 0 ? FAMILY[idx - 1] : null;
export const NEXT: FamilyEntry = idx < FAMILY.length - 1 ? FAMILY[idx + 1] : FAMILY[0];

/** Academic oxide is for paper only; on night surfaces use its night accent. */
export const onNight = (e: FamilyEntry): string => e.accentOnNight || e.accent;

export const WORDS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];

/** The S glyph path, viewBox 0 0 413.5 258. */
export const GLYPH_PATH: string = /\sd="([^"]+)"/.exec(glyphSvg)?.[1] ?? '';

/** Accent for a URL if it belongs to the family (case-insensitive host match), else null. */
export function familyAccentFor(url: string): string | null {
  let host = '';
  try {
    host = new URL(url).host.toLowerCase();
  } catch {
    return null;
  }
  const hit = FAMILY.find((e) => new URL(e.url).host.toLowerCase() === host);
  return hit ? onNight(hit) : null;
}
