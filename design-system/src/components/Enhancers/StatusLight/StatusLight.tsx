import type { ReactNode } from 'react';
import './StatusLight.css';

// ─── Types ────────────────────────────────────────────────────────────────────

export type StatusLightStatus =
  'default' | 'error' | 'success' | 'warning' | 'informational' | 'disabled';

export type StatusLightPosition = 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';

export interface StatusLightProps {
  /** The element the status dot anchors to. */
  children: ReactNode;
  /** Color of the status dot. @default 'default' */
  status?: StatusLightStatus;
  /** Corner at which to anchor the dot. @default 'bottom-end' */
  position?: StatusLightPosition;
  /** Accessible label for the dot (read by screen readers). */
  label?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function StatusLight({
  children,
  status,
  position = 'bottom-end',
  label,
}: StatusLightProps) {
  const resolvedStatus = status ?? 'default';
  return (
    <span className="sds-status-light">
      {children}
      <span
        className={[
          'sds-status-light__dot',
          `sds-status-light__dot--${resolvedStatus}`,
          `sds-status-light__dot--${position}`,
        ].join(' ')}
        aria-label={label}
        role={label ? 'img' : undefined}
        aria-hidden={label ? undefined : true}
      />
    </span>
  );
}
