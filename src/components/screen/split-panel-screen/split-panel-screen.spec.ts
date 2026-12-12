import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './split-panel-screen.tsx';
import './split-panel-trigger.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './split-panel-screen.samples.ts';

describe('split-panel-screen', () => {
  it('renders bx-split-panel-screen with its defaults', async () => {
    const host = await mount('<bx-split-panel-screen></bx-split-panel-screen>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['loadingLabel'],
  classes: ['bx-split-panel-screen__trigger'],
});
