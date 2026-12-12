import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './file-upload.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './file-upload.samples.ts';

describe('file-upload', () => {
  it('renders bx-file-upload with its defaults', async () => {
    const host = await mount('<bx-file-upload></bx-file-upload>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['file', 'list', 'remove'],
  settings: ['name', 'required', 'value'],
  classes: [
    'bx-file-upload__file', 'bx-file-upload__file--error', 'bx-file-upload__file-error', 'bx-file-upload__file-icon', 'bx-file-upload__file-name',
    'bx-file-upload__file-size', 'bx-file-upload__file-text', 'bx-file-upload__list', 'bx-file-upload__remove', 'bx-file-upload__zone--dragging',
  ],
});
