/**
 * Glyphsmith family components (kit markup ported to JSX; class names and
 * structure identical to docs/family-kit/snippets/ann.html).
 */
import type { CSSProperties } from 'react';
import { FAMILY, HERE, PREV, NEXT, GLYPH_PATH, WORDS, onNight } from '../../data/family';

type Vars = CSSProperties & Record<`--${string}`, string>;

export function Glyph({ className, label }: { className?: string; label?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 413.5 258"
      focusable="false"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <path d={GLYPH_PATH} />
    </svg>
  );
}

/** Chapter mark: `Ch. III · The research` (words hidden at <= 620px by the kit). */
export function ChapterMark({ className = '' }: { className?: string }) {
  return (
    <span className={`gs-chmark ${className}`.trim()}>
      <b>Ch. {HERE.numeral}</b>
      <span className="gs-chmark__t"> · {HERE.chapterTitle}</span>
    </span>
  );
}

/** Hero opening line (N.2). */
export function OpeningLine({ className = '' }: { className?: string }) {
  return (
    <p className={`gs-opening ${className}`.trim()}>
      <span className="gs-opening__mark">Chapter {HERE.numeral} · {HERE.chapterTitle}</span> {HERE.opening}
    </p>
  );
}

/** Chapter handoff (N.3.3): previous and next chapter plates. */
export function ChapterHandoff({ className = '' }: { className?: string }) {
  return (
    <nav className={`gs-chapters ${className}`.trim()} aria-label="Chapters of the story">
      {PREV ? (
        <a className="gs-plate gs-chapters__prev" href={PREV.url} rel="me" style={{ '--gs-c': onNight(PREV) } as Vars}>
          <span className="gs-chapters__mark">
            <span className="gs-chapters__arrow" aria-hidden="true">←</span>{' '}
            <span className="gs-vh">Previous: </span><b>Chapter {PREV.numeral}</b> · {PREV.chapterTitle}
          </span>
          <span className="gs-chapters__domain">{PREV.domain}</span>
          <span className="gs-chapters__line">{PREV.openingFirst}</span>
        </a>
      ) : (
        <div className="gs-plate gs-chapters__prev is-start">
          <span className="gs-chapters__line">This is the first chapter</span>
        </div>
      )}
      <a className="gs-plate gs-chapters__next" href={NEXT.url} rel="me" style={{ '--gs-c': onNight(NEXT) } as Vars}>
        <span className="gs-chapters__mark">
          <span className="gs-vh">Next: </span><b>Chapter {NEXT.numeral}</b> · {NEXT.chapterTitle}{' '}
          <span className="gs-chapters__arrow" aria-hidden="true">→</span>
        </span>
        <span className="gs-chapters__domain">{NEXT.domain}</span>
        <span className="gs-chapters__line">{NEXT.openingFirst}</span>
      </a>
    </nav>
  );
}

/** Hallmark footer (1.3d) with the story map (N.3.4). */
export function FamilyFooter({ legal = '© 2026 Ann Naser Nabil', className = '' }: { legal?: string; className?: string }) {
  const hub = FAMILY.find((e) => e.hub)!;
  return (
    <footer className={`gs-foot ${className}`.trim()}>
      <div className="gs-foot__in">
        <a className="gs-foot__hub" href={hub.url} rel="me">
          <Glyph />
          <span>
            <span className="gs-foot__kicker">Part of the Glyphsmith family</span>
            <span className="gs-foot__hubline">
              {hub.domain} — the research and engineering practice <span className="gs-foot__arrow" aria-hidden="true">→</span>
            </span>
          </span>
        </a>
        <div className="gs-map">
          <h2 className="gs-map__h">The story so far</h2>
          <ol className="gs-map__list" aria-label="The story so far">
            {FAMILY.map((e) => {
              const heat = e.chapter < HERE.chapter ? 'forged' : e.chapter === HERE.chapter ? 'heating' : 'cold';
              const said = `Chapter ${WORDS[e.chapter]}, ${e.chapterTitle.toLowerCase()}, ${e.domain}`;
              const marker = e.hub ? <Glyph className="gs-map__s" /> : <span className={`gs-heat is-${heat}`} aria-hidden="true" />;
              return (
                <li key={e.domain} className={`gs-map__st is-${heat}`} style={{ '--gs-c': onNight(e) } as Vars}>
                  {e === HERE ? (
                    <span aria-current="page">
                      {marker}
                      <span className="gs-map__n" aria-hidden="true">Ch. {e.numeral}</span>
                      <span className="gs-map__d" aria-hidden="true">{e.domain}</span>
                      <span className="gs-map__here" aria-hidden="true">you are here</span>
                      <span className="gs-vh">{said}, you are here</span>
                    </span>
                  ) : (
                    <a href={e.url} rel="me">
                      {marker}
                      <span className="gs-map__n" aria-hidden="true">Ch. {e.numeral}</span>
                      <span className="gs-map__d" aria-hidden="true">{e.domain}</span>
                      <span className="gs-map__t" aria-hidden="true">{e.chapterTitle}</span>
                      <span className="gs-vh">{said}</span>
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
        <div className="gs-foot__base">
          <ul className="gs-legend" aria-label="Heat legend">
            <li><span className="gs-heat is-cold" aria-hidden="true" />cold</li>
            <li><span className="gs-heat is-heating" aria-hidden="true" />heating</li>
            <li><span className="gs-heat is-forged" aria-hidden="true" />forged</li>
          </ul>
          <p className="gs-foot__legal">{legal}</p>
        </div>
      </div>
    </footer>
  );
}
