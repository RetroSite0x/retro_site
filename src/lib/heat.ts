/** Shared heat vocabulary (family spec 1.3a). */
export type Heat = 'cold' | 'heating' | 'forged';

const HEATING = /in (progress|development|revision)|prepar(ing|ation)|draft|prototyp|building|wip|under review|submitted/i;
const COLD = /archiv|retired|deprecated|planning|planned|upcoming|idea/i;

export function heatOf(status: string): Heat {
  if (HEATING.test(status)) return 'heating';
  if (COLD.test(status)) return 'cold';
  return 'forged';
}

/**
 * A file's status: a `status:` line (front matter, `key: value` header or a
 * Markdown `**Status:**` line) within its first 12 lines. Null when absent.
 */
export function statusOf(content: string | undefined): string | null {
  if (!content) return null;
  const lines = content.split('\n', 12);
  for (const line of lines) {
    const m = /^\s*(?:[-*]\s+)?\**status\**\s*:\s*\**\s*(.+?)\s*$/i.exec(line);
    if (m && m[1]) return m[1].replace(/\*+$/, '').trim() || null;
  }
  return null;
}
