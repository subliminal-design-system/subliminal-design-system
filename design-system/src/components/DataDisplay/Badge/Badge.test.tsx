import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Badge, type BadgeFillStyle, type BadgeSize, type BadgeStatus } from './Badge';

const STATUSES: BadgeStatus[] = [
  'primary',
  'neutral',
  'informational',
  'success',
  'warning',
  'error',
];

describe('Badge', () => {
  it('renders its label with the subtitle-small type class', () => {
    const { container } = render(<Badge label="New" />);
    expect(screen.getByText('New')).toHaveClass('sds-badge__label');
    expect(container.firstElementChild).toHaveClass('sds-badge', 'sds-text--subtitle-small');
  });

  it('defaults to large, filled, primary', () => {
    const { container } = render(<Badge label="New" />);
    expect(container.firstElementChild).toHaveClass(
      'sds-badge--large',
      'sds-badge--filled',
      'sds-badge--primary',
    );
    expect(container.firstElementChild).not.toHaveClass('sds-badge--static');
  });

  it.each(STATUSES)('applies the %s status class', (status) => {
    const { container } = render(<Badge label={status} status={status} />);
    expect(container.firstElementChild).toHaveClass(`sds-badge--${status}`);
  });

  it.each<[BadgeSize, BadgeFillStyle]>([
    ['small', 'hollow'],
    ['large', 'hollow'],
    ['small', 'filled'],
  ])('applies size %s and fill style %s', (size, fillStyle) => {
    const { container } = render(<Badge label="Beta" size={size} fillStyle={fillStyle} />);
    expect(container.firstElementChild).toHaveClass(
      `sds-badge--${size}`,
      `sds-badge--${fillStyle}`,
    );
  });

  it('applies the static modifier', () => {
    const { container } = render(<Badge label="Live" isStatic />);
    expect(container.firstElementChild).toHaveClass('sds-badge--static');
  });

  it('renders no icon slot without an icon', () => {
    const { container } = render(<Badge label="New" />);
    expect(container.querySelector('.sds-badge__icon')).toBeNull();
    expect(container.firstElementChild).not.toHaveClass('sds-badge--icon-start');
    expect(container.firstElementChild).not.toHaveClass('sds-badge--icon-end');
  });

  it('renders a decorative icon before the label by default', () => {
    const { container } = render(<Badge label="New" icon={<svg data-testid="icon" />} />);
    const root = container.firstElementChild!;
    const icon = root.querySelector('.sds-badge__icon');
    expect(root).toHaveClass('sds-badge--icon-start');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(root.firstElementChild).toBe(icon);
  });

  it('renders the icon after the label when iconPosition is end', () => {
    const { container } = render(
      <Badge label="New" icon={<svg data-testid="icon" />} iconPosition="end" />,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveClass('sds-badge--icon-end');
    expect(root.lastElementChild).toHaveClass('sds-badge__icon');
  });

  it('forwards role, aria-label and className', () => {
    render(<Badge label="3" role="status" aria-label="3 new messages" className="extra" />);
    const badge = screen.getByRole('status', { name: '3 new messages' });
    expect(badge).toHaveClass('sds-badge', 'extra');
  });
});
