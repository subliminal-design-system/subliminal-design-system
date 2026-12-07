import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Avatar, type AvatarSize } from './Avatar';

// ─── Initials typography ──────────────────────────────────────────────────────

describe('Avatar — initials typography', () => {
  const cases: [AvatarSize, string][] = [
    ['small', 'sds-text--interactive-small'],
    ['medium', 'sds-text--interactive-small'],
    ['large', 'sds-text--interactive-medium'],
  ];

  it.each(cases)('%s initials carry %s', (size, typographyClass) => {
    const { container } = render(<Avatar name="Ada Lovelace" size={size} />);
    const initials = container.querySelector('.sds-avatar__initials');
    expect(initials).toHaveTextContent('AL');
    expect(initials).toHaveClass(typographyClass);
  });
});
