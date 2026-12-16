import { useState, useCallback, type CSSProperties } from 'react';
import { useSystemStore } from '../../store/useSystem';
import { familyAccentFor } from '../../data/family';
import { Glyph, ChapterHandoff, FamilyFooter } from '../Family/Family';
import styles from '../../styles/components/browser.module.css';

interface Bookmark {
  label: string;
  url: string;
  desc: string;
}

const BOOKMARKS: Bookmark[] = [
  { label: 'Glyphsmith', url: 'https://glyphsmith.dev/', desc: 'research & engineering practice' },
  { label: 'Personal Site', url: 'https://nabil.iam.bd/', desc: 'ann nabil — home' },
  { label: 'GitHub', url: 'https://github.com/nabil0x', desc: 'code & projects' },
  { label: 'nabil.ami.bd', url: 'https://nabil.ami.bd/', desc: 'automation portfolio' },
  { label: 'nabil.dev.bd', url: 'https://nabil.dev.bd/', desc: 'engineering notebook' },
  { label: 'ubermensch.is-a.dev', url: 'https://ubermensch.is-a.dev/', desc: 'writing & projects' },
  { label: 'Academic Site', url: 'https://Ann-Naser-Nabil.github.io/', desc: 'research & publications' },
  { label: 'HuggingFace', url: 'https://huggingface.co/AnnNaserNabil', desc: 'datasets & models' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/ann-naser-nabil', desc: 'professional profile' },
  { label: 'Bitly', url: 'https://bit.ly/m/Ubermensch', desc: 'links & pages' },
  { label: 'arXiv', url: 'https://arxiv.org/search/?query=Ann+Naser+Nabil', desc: 'papers' },
];

interface BrowserViewerProps {
  initialUrl?: string;
}

export function BrowserViewer({ initialUrl }: BrowserViewerProps) {
  const [url, setUrl] = useState(initialUrl ?? '');
  // A window opened on a URL (FORGE OS > About Glyphsmith) shows it as launched.
  const [lastUrl, setLastUrl] = useState<string | null>(initialUrl ?? null);
  const isForge = useSystemStore((s) => s.theme) === 'forge';

  const navigate = useCallback((target: string) => {
    const trimmed = target.trim();
    if (!trimmed) return;

    let resolved = trimmed;
    if (!/^https?:\/\//i.test(resolved)) {
      resolved = 'https://' + resolved;
    }

    setUrl(resolved);
    setLastUrl(resolved);

    const link = document.createElement('a');
    link.href = resolved;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
    link.remove();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(url);
  };

  // Bookmarks are real links (crawlable, open in a new tab); the window records the launch.
  const handleBookmark = (bookmark: Bookmark) => {
    setUrl(bookmark.url);
    setLastUrl(bookmark.url);
  };

  return (
    <div className={styles.browser}>
      <div className={styles.toolbar}>
        <span className={styles.navDeco}>[WEB]</span>
        <form className={styles.urlForm} onSubmit={handleSubmit}>
          <input
            className={styles.urlInput}
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL..."
            aria-label="URL"
          />
          <button type="submit" className={styles.goBtn} title="Open in new tab">GO</button>
        </form>
      </div>

      <div className={styles.content}>
        {lastUrl ? (
          <div className={styles.launched}>
            <p>Opened in new tab:</p>
            <p className={styles.launchedUrl}>{lastUrl}</p>
            <button className={styles.backBtn} onClick={() => setLastUrl(null)}>
              &larr; Back to bookmarks
            </button>
          </div>
        ) : (
          <div className={`${styles.bookmarks} fam`}>
            <div className={styles.bookmarksHeader}>Bookmarks</div>
            <div className={styles.bookmarkGrid}>
              {BOOKMARKS.map((bm, i) => {
                const accent = familyAccentFor(bm.url);
                const isHub = i === 0;
                return (
                  <a
                    key={bm.url}
                    href={bm.url}
                    target="_blank"
                    rel={accent ? 'me noopener' : 'noopener noreferrer'}
                    className={`${styles.bookmarkItem}${isForge ? ' gs-plate' : ''}${isHub ? ` ${styles.bookmarkHub}` : ''}`}
                    onClick={() => handleBookmark(bm)}
                    title={bm.url}
                    style={{ '--gs-c': accent ?? 'var(--gs-steel)' } as CSSProperties}
                  >
                    {isHub ? (
                      <Glyph className={styles.bookmarkS} />
                    ) : (
                      <span className={styles.bookmarkDot} aria-hidden="true" />
                    )}
                    <span className={styles.bookmarkText}>
                      <span className={styles.bookmarkLabel}>{bm.label}</span>
                      <span className={styles.bookmarkDesc}>{bm.desc}</span>
                    </span>
                  </a>
                );
              })}
            </div>
            <p className={styles.bookmarksHint}>
              or type a URL above and press GO
            </p>
            <ChapterHandoff className={styles.famHandoff} />
            <FamilyFooter className={styles.famFoot} />
          </div>
        )}
      </div>

      <div className={styles.statusBar}>
        <span className={styles.statusText}>
          {lastUrl ? `Connected — ${lastUrl}` : 'Ready'}
        </span>
      </div>
    </div>
  );
}
