import type { Heat } from '../../lib/heat';

/**
 * Heat pill for a file or project status (signature device; forge theme only).
 * Rendered as its own grid cell (`fs-cell`, hidden in the classic themes) so rows without
 * a status keep the columns aligned.
 */
export function StatusPill({ info }: { info: { status: string; heat: Heat } | null }) {
  return (
    <span className="fs-cell">
      {info && (
        <span className={`gs-pill is-${info.heat}`} title={`status: ${info.status}`}>
          {info.status}
        </span>
      )}
    </span>
  );
}
