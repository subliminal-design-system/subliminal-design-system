import './Badge.css';

// ─── Types ────────────────────────────────────────────────────────────────────

export type BadgeStatus = 'primary' | 'neutral' | 'informational' | 'success' | 'warning' | 'error';
export type BadgeSize = 'large' | 'small';
export type BadgeFillStyle = 'filled' | 'hollow';

export interface BadgeProps {
  label: string;
  /** @default 'large' */
  size?: BadgeSize;
  /** @default 'filled' */
  fillStyle?: BadgeFillStyle;
  /** @default 'primary' */
  status?: BadgeStatus;
  /** Decorative icon — rendered at `iconPosition` side of the label */
  icon?: React.ReactNode;
  /** @default 'start' */
  iconPosition?: 'start' | 'end';
  /** On-media variant — white-on-translucent for use on dark backgrounds */
  isStatic?: boolean;
  role?: React.AriaRole;
  'aria-label'?: string;
  className?: string;
}

// ─── Badge ──────────────────────────────────────────────────────────────────────

export function Badge({
  label,
  size = 'large',
  fillStyle = 'filled',
  status,
  icon,
  iconPosition = 'start',
  isStatic = false,
  role,
  'aria-label': ariaLabel,
  className,
}: BadgeProps) {
  const resolvedStatus = status ?? 'primary';
  const rootClasses = [
    'sds-badge',
    'sds-text--subtitle-small',
    `sds-badge--${size}`,
    `sds-badge--${fillStyle}`,
    `sds-badge--${resolvedStatus}`,
    isStatic && 'sds-badge--static',
    icon && iconPosition === 'start' && 'sds-badge--icon-start',
    icon && iconPosition === 'end' && 'sds-badge--icon-end',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const iconNode = icon ? (
    <span className="sds-badge__icon" aria-hidden="true">
      {icon}
    </span>
  ) : null;

  return (
    <span className={rootClasses} role={role} aria-label={ariaLabel}>
      {icon && iconPosition === 'start' && iconNode}
      <span className="sds-badge__label">{label}</span>
      {icon && iconPosition === 'end' && iconNode}
    </span>
  );
}
