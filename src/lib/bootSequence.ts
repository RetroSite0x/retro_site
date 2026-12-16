/**
 * Beat model + factual content for the cinematic "NABIL/86 — COLD BOOT" sequence.
 *
 * Architecture: a discriminated union of beat types, played in order by
 * `useBootSequence`. Each beat has a `kind` that the driver switches on to
 * schedule its own timers and state transitions.
 */

import { HERE } from '../data/family';

// ── Beat types ──────────────────────────────────────────────────────────────

export type BootBeatKind =
  | 'powerOn'
  | 'nameAssemble'
  | 'whoami'
  | 'identityCard'
  | 'work'
  | 'research'
  | 'impact'
  | 'humanity'
  | 'glitch'
  | 'technoGlitch'
  | 'signOff';

export interface BootBeat {
  readonly kind: BootBeatKind;
}

// ── Content constants (factual — do NOT invent) ─────────────────────────────

export const POST_LINE =
  'NABIL/86 BIOS v2.4 \u00b7 CRAY X-MP/48 \u00b7 phosphor P1';

export const PROGRESS_MODULES: readonly string[] = [
  'mounting /home/ann',
  'loading bangla-font',
  'narrative-engine',
  'beni-corpus',
  'llm-agents',
  'css-renderer',
];

export const WHOAMI_NAME = 'Ann Naser Nabil';

export const NAME_ASSEMBLE_TEXT = 'Ann Naser Nabil';

export const IDENTITY_CARD: readonly string[] = [
  '+-----------------------------------+',
  '|  Ann Naser Nabil                  |',
  '|  Researcher & AI Systems Builder  |',
  '|  Dhaka, Bangladesh                |',
  '|  Jahangirnagar University         |',
  '|  BSc Econ \u00b7 MSc Econ (completing) |',
  '+-----------------------------------+',
];

export const RESEARCH_AREAS: readonly string[] = [
  '\u2022 Low-Resource Bangla NLP',
  '\u2022 Multilingual LLMs',
  '\u2022 Computational Social Science',
  '\u2022 Economic Narrative Analysis',
];

export const BENI_COUNTUP_TARGET = 1_470_000;
export const BENI_DISPLAY = '1.47M+';
export const BANGALA_CORPUS = '10-language Global corpus';

export const HUMANITY_WRONG = 'Ann Naser Nabli';
export const HUMANITY_CORRECTION = 'bil';

export const GLITCH_LINES: readonly string[] = [
  '### SIGNAL LOST ###',
  '### RECONNECTING... ###',
];



export const TECHNO_GLITCH_LINES: readonly string[] = [
  '▓▒░ SIGNAL INTERFERENCE DETECTED ░▒▓',
  '▓▒░ RECALIBRATING PHOSPHOR ARRAY ░▒▓',
  '▓▒░ NEURAL LINK REESTABLISHING    ░▒▓',
];

export const VISITOR_COUNT_TARGET = 42_819;
export const VISITOR_COUNT_DISPLAY = '42,819';
export const VISITOR_SCRAMBLE_TEXT = 'Visitors: 42,819';

export const LINKS_LINE =
  'github.com/nabil0x \u00b7 nabil.iam.bd \u00b7 ORCID 0009-0006-3561-045X';

export const WORK_HEADING = 'Work & Passion:';

export const WORK_ROLES: readonly string[] = [
  '\u2022 Lead Technical Architect @ Doshomik IELTS',
  '\u2022 AI Engineer @ B2G Soft',
  '\u2022 Research Operation Lead @ ResearchDen',
  '\u2022 Maintainer @ LILA Lab',
];

export const WELCOME_MSG = 'System ready. Welcome, Ann.';

/** Chapter III of the Glyphsmith story, printed (dim) just before WELCOME_MSG. Copy lives in family.json. */
export const CHAPTER_LINES: readonly string[] = [
  `CHAPTER ${HERE.numeral} \u00b7 ${HERE.chapterTitle.toUpperCase()}`,
  `${HERE.opening} \u00b7 glyphsmith.dev`,
];

// ── Ordered beat sequence ───────────────────────────────────────────────────

function maybeInsertGlitch(): readonly BootBeat[] {
  const beats: BootBeat[] = [{ kind: 'nameAssemble' }, { kind: 'powerOn' }, { kind: 'whoami' }];
  beats.push(
    { kind: 'identityCard' },
    { kind: 'work' },
    { kind: 'research' },
    { kind: 'impact' },
    { kind: 'humanity' },
  );
  if (Math.random() < 1.0) {
    beats.push({ kind: 'technoGlitch' });
  }
  beats.push(
    { kind: 'glitch' },
    { kind: 'signOff' },
  );
  return beats;
}

export const BOOT_BEATS: readonly BootBeat[] = maybeInsertGlitch();
