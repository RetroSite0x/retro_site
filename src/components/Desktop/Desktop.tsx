import { useEffect, useCallback, useState } from 'react';
import { useWindowsStore } from '../../store/useWindows';
import { useSystemStore, type WallpaperId } from '../../store/useSystem';
import { useContextMenuStore } from '../../store/useContextMenu';
import { MenuBar } from './MenuBar';
import { IconGrid } from './IconGrid';
import { WindowManager } from '../WindowManager/WindowManager';
import { ContextMenu } from './ContextMenu';
import { Glyph } from '../Family/Family';
import type { Heat } from '../../lib/heat';
import styles from '../../styles/components/desktop.module.css';

const WALLPAPER_ORDER: WallpaperId[] = ['ann', 'grid', 'circuit', 'none'];

const WALLPAPER_ART: Record<WallpaperId, string[] | null> = {
  ann: [
    ' █████   ██   ██   ██   ██',
    '██   ██  ███  ██  ███  ██',
    '██   ██  ████ ██  ████ ██',
    '██   ██  ██ ████  ██ ████',
    '██   ██  ██  ███  ██  ███',
    ' █████   ██   ██  ██   ██',
  ],
  grid: [
    '·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·',
    '                                                                       ',
    '·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·',
    '                                                                       ',
    '·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·',
    '                                                                       ',
    '·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·',
    '                                                                       ',
    '·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·   ·',
  ],
  circuit: [
    '┌───┬───┐ ┌─────┐ ┌───┬───┐ ┌─────┐',
    '│   │   ├─┤     ├─┤   │   ├─┤     │',
    '│   ├───┘ └──┬──┘ └───┤   │ └──┬──┘',
    '│   │      ┌─┘        │   │    │   ',
    '├───┘      │    ┌─────┤   ├────┘   ',
    '│        ┌─┘    │     │   │        ',
    '└────────┘      └─────┘   └────────',
  ],
  none: null,
};

function Wallpaper() {
  const wallpaper = useSystemStore((s) => s.wallpaper);
  const theme = useSystemStore((s) => s.theme);
  const lines = WALLPAPER_ART[wallpaper];

  // Forge OS: the default wallpaper is the S, outlined in ember, over a faint 45° grid.
  if (theme === 'forge' && wallpaper === 'ann') {
    return (
      <div className={`${styles.wallpaper} ${styles.wallpaperForge}`} aria-hidden="true">
        <Glyph className={styles.wallpaperS} />
      </div>
    );
  }

  if (!lines) return null;

  return (
    <div className={styles.wallpaper} aria-hidden="true">
      <div className={`${styles.wallpaperInner} ${wallpaper === 'grid' ? styles.wallpaperGrid : ''} ${wallpaper === 'circuit' ? styles.wallpaperCircuit : ''}`}>
        {lines.map((line, i) => (
          <div key={i} className={styles.wallpaperLine}>{line}</div>
        ))}
      </div>
    </div>
  );
}

/**
 * Heat of a window, from focus and recency (signature device, spec 2.4):
 * focused = heating; focused within the last 60s = forged; idle or minimised = cold.
 * Recomputes on every focus change and once every 15s.
 */
const FORGED_WINDOW_MS = 60_000;
// Every focus change is recorded at store level, so windows opened and focused in
// one batch (the web + terminal pair on first render) are all remembered.
const lastFocused = new Map<string, number>();
{
  const first = useWindowsStore.getState().focusedId;
  if (first) lastFocused.set(first, Date.now());
}
useWindowsStore.subscribe((state, prev) => {
  if (state.focusedId && state.focusedId !== prev.focusedId) lastFocused.set(state.focusedId, Date.now());
});

function useWindowHeat(focusedId: string | null) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    setNow(Date.now());
  }, [focusedId]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  return useCallback(
    (id: string, isMinimized: boolean): Heat => {
      if (isMinimized) return 'cold';
      if (id === focusedId) return 'heating';
      const at = lastFocused.get(id);
      return at !== undefined && now - at <= FORGED_WINDOW_MS ? 'forged' : 'cold';
    },
    [focusedId, now]
  );
}

export function Desktop() {
  const openWindow = useWindowsStore((s) => s.openWindow);
  const minimizeAll = useWindowsStore((s) => s.minimizeAll);
  const wallpaper = useSystemStore((s) => s.wallpaper);
  const setWallpaper = useSystemStore((s) => s.setWallpaper);
  const openMenu = useContextMenuStore((s) => s.openMenu);
  const closeMenu = useContextMenuStore((s) => s.closeMenu);

  // Open terminal + browser windows on first desktop render
  useEffect(() => {
    const existingWindows = useWindowsStore.getState().windows;
    const hasTerminal = Object.values(existingWindows).some(
      (w) => w.content.type === 'terminal'
    );
    const hasBrowser = Object.values(existingWindows).some(
      (w) => w.content.type === 'browser'
    );

    if (!hasBrowser) {
      openWindow({
        title: 'web',
        content: { type: 'browser' },
        width: 800,
        height: 500,
        x: Math.max(0, window.innerWidth - 840),
        y: 60,
      });
    }

    if (!hasTerminal) {
      openWindow({
        title: 'terminal',
        content: { type: 'terminal' },
        width: 640,
        height: 360,
        x: Math.max(0, window.innerWidth - 680),
        y: 140,
      });
    }
  }, [openWindow]);

  const handleDesktopContextMenu = useCallback(
    (e: React.MouseEvent) => {
      const nextWallpaper = () => {
        const idx = WALLPAPER_ORDER.indexOf(wallpaper);
        const next = (idx + 1) % WALLPAPER_ORDER.length;
        setWallpaper(WALLPAPER_ORDER[next]);
      };

      openMenu(e, [
        {
          label: 'New Terminal',
          onSelect: () =>
            openWindow({
              title: 'terminal',
              content: { type: 'terminal' },
            }),
        },
        {
          label: 'Show Desktop',
          onSelect: () => minimizeAll(),
        },
        {
          separatorBefore: true,
          label: 'Next Wallpaper',
          onSelect: nextWallpaper,
        },
      ]);
    },
    [openMenu, openWindow, minimizeAll, wallpaper, setWallpaper]
  );

  const handleDesktopClick = useCallback(
    (e: React.MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[role="menu"]')) return;
      closeMenu();
    },
    [closeMenu]
  );

  const windows = useWindowsStore((s) => s.windows);
  const focusedId = useWindowsStore((s) => s.focusedId);
  const focusWindow = useWindowsStore((s) => s.focusWindow);
  const restoreWindow = useWindowsStore((s) => s.restoreWindow);
  const heatOfWindow = useWindowHeat(focusedId);

  const handleTaskbarClick = useCallback((id: string, isMinimized: boolean) => {
    if (isMinimized) {
      restoreWindow(id);
    } else {
      focusWindow(id);
    }
  }, [restoreWindow, focusWindow]);

  return (
    <div
      className={styles.desktop}
      id="main"
      tabIndex={-1}
      role="application"
      aria-label="Desktop"
      onContextMenu={handleDesktopContextMenu}
      onClick={handleDesktopClick}
    >
      <h1 className="sr-only">Ann Naser Nabil · Forge OS, an NLP research desktop</h1>
      <Wallpaper />
      <MenuBar />
      <IconGrid />
      <div className={styles.windowLayer} role="region" aria-label="Windows">
        <WindowManager />
      </div>
      <div className={styles.taskbar} role="toolbar" aria-label="Window taskbar">
        {Object.values(windows).map((w) => {
          const heat = heatOfWindow(w.id, w.isMinimized);
          return (
            <button
              key={w.id}
              className={`${styles.taskbarItem} ${w.isMinimized ? styles.taskbarItemMinimized : ''} ${styles[`tab_${heat}`] ?? ''}`}
              onClick={() => handleTaskbarClick(w.id, w.isMinimized)}
              aria-label={`${w.title}${w.isMinimized ? ' (minimized)' : ''}`}
              data-heat={heat}
            >
              <span className={`gs-heat is-${heat} ${styles.taskbarHeat}`} aria-hidden="true" />
              {w.title}
            </button>
          );
        })}
        <button
          className={styles.showDesktopBtn}
          onClick={minimizeAll}
          aria-label="Show Desktop"
        >
          ▾
        </button>
      </div>
      <ContextMenu />
    </div>
  );
}
