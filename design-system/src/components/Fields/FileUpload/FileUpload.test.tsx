import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { FileUpload } from './FileUpload';

describe('FileUpload', () => {
  it('disables the Upload button and ignores drag-over', () => {
    const { container } = render(<FileUpload disabled />);
    expect(screen.getByRole('button', { name: 'Upload' })).toBeDisabled();
    const zone = container.querySelector('.sds-file-upload__zone')!;
    zone.dispatchEvent(new Event('dragenter', { bubbles: true }));
    expect(zone).not.toHaveAttribute('data-drag-over');
  });

  it('shows the message in the neutral hint style', () => {
    const { container } = render(<FileUpload message="PNG only" />);
    expect(container.querySelector('.sds-file-upload__hint')).toHaveTextContent('PNG only');
  });

  it('shows the message in the error style when error is set', () => {
    const { container } = render(<FileUpload message="Too big" error />);
    expect(container.querySelector('.sds-file-upload__error-message')).toHaveTextContent('Too big');
  });
});
