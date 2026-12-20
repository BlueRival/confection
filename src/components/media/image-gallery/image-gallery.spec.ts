import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { allInside, click, heard, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import '../../overlays/modal-dialog/modal-dialog.tsx';
import './image-gallery.tsx';
import { samples } from './image-gallery.samples.ts';

checkContract(import.meta.dirname, samples);

const PICTURES = [
  { src: '/a.jpg', alt: 'A harbor', caption: 'The harbor.', thumbnail: '/a-small.jpg' },
  { src: '/b.jpg', alt: 'A bridge' },
  { src: '/c.jpg', alt: 'A market', caption: 'The market.' },
];

interface GalleryHost extends HTMLElement {
  current: number;
  pictures: SettingValue;
}
interface DialogHost extends HTMLElement {
  open: boolean;
  heading: string;
  close(reason?: string): Promise<void>;
}

// A gallery, and what a person sees of the dialog.
async function gallery(settings: Record<string, SettingValue> = {}) {
  const host = await mountElement<GalleryHost>('cf-image-gallery', { pictures: PICTURES, ...settings });
  const dialog = inside<DialogHost>(host, '[part="dialog"]');
  const large = (): string | null | undefined => host.shadowRoot?.querySelector('[part="picture"]')?.getAttribute('src');
  const button = (name: string): HTMLElement => inside(host, `[part="${name}-button"]`);
  return { host, dialog, large, button };
}

describe('image-gallery', () => {
  it('names each button after its picture, and lists the smaller file when there is one', async () => {
    const { host } = await gallery();
    const images = allInside(host, '[part="button"] img');
    expect(images.map((image) => [image.getAttribute('src'), image.getAttribute('alt')])).toEqual([
      ['/a-small.jpg', 'A harbor'],
      ['/b.jpg', 'A bridge'],
      ['/c.jpg', 'A market'],
    ]);
  });

  it('shows the picture that is pressed large, and gives its position', async () => {
    const { host, dialog, large } = await gallery();
    const changes = heard(host, 'cf-picture-change');
    expect(dialog.open).toBe(false);
    await click(present(allInside(host, '[part="button"]')[2]));
    expect([dialog.open, dialog.heading, large(), changes]).toEqual([true, 'Picture 3 of 3', '/c.jpg', [{ current: 3 }]]);
  });

  it('goes to the picture before and after, and stops at both ends without an event', async () => {
    const { host, large, button } = await gallery({ current: 2 });
    const changes = heard(host, 'cf-picture-change');
    await click(button('next'));
    await click(button('next'));
    expect([large(), button('next').getAttribute('aria-disabled'), button('previous').getAttribute('aria-disabled')]).toEqual([
      '/c.jpg',
      'true',
      null,
    ]);
    await click(button('previous'));
    await click(button('previous'));
    await click(button('previous'));
    expect([large(), button('previous').getAttribute('aria-disabled'), changes]).toEqual([
      '/a.jpg',
      'true',
      [{ current: 3 }, { current: 2 }, { current: 1 }],
    ]);
  });

  it('moves with the arrow keys, Home and End', async () => {
    const { host, dialog } = await gallery({ current: 1 });
    const seen: number[] = [];
    for (const key of ['ArrowRight', 'ArrowLeft', 'End', 'Home']) {
      expect((await press(dialog, key)).defaultPrevented).toBe(true);
      seen.push(host.current);
    }
    expect(seen).toEqual([2, 1, 3, 1]);
  });

  it('turns the arrow keys around in a page that reads from right to left', async () => {
    const { host, dialog } = await gallery({ current: 1 });
    host.style.direction = 'rtl';
    await press(dialog, 'ArrowLeft');
    expect(host.current).toBe(2);
  });

  it('leaves the keys of the browser alone', async () => {
    const { host, dialog } = await gallery({ current: 2 });
    expect((await press(dialog, 'ArrowLeft', { altKey: true })).defaultPrevented).toBe(false);
    expect((await press(dialog, 'Tab')).defaultPrevented).toBe(false);
    expect(host.current).toBe(2);
  });

  it('says the picture after a move, and not when the dialog opens', async () => {
    const { host, button } = await gallery({ current: 1 });
    expect(textsOf(host, '[role="status"]')).toEqual(['']);
    await click(button('next'));
    expect(textsOf(host, '[role="status"]')).toEqual(['Picture 2 of 3: A bridge']);
  });

  it('goes back to the list when the dialog closes, with one event of its own', async () => {
    const { host, dialog, button, large } = await gallery({ current: 1 });
    await click(button('next'));
    const changes = heard(host, 'cf-picture-change');
    const closes = heard(host, 'cf-close');
    await dialog.close('escape');
    await rendered();
    await rendered();
    expect([host.current, large(), changes, closes, textsOf(host, '[role="status"]')]).toEqual([0, undefined, [{ current: 0 }], [], ['']]);
  });

  it('sends no event when the page itself closes the picture', async () => {
    const { host, dialog } = await gallery({ current: 1 });
    const changes = heard(host, 'cf-picture-change');
    host.current = 0;
    await rendered();
    await rendered();
    expect([dialog.open, changes]).toEqual([false, []]);
  });

  it('shows captions in the list only when asked', async () => {
    expect(textsOf((await gallery()).host, 'li [part="caption"]')).toEqual([]);
    expect(textsOf((await gallery({ captions: true })).host, 'li [part="caption"]')).toEqual(['The harbor.', 'The market.']);
  });

  it('opens nothing when the position has no picture, or the pictures have not loaded yet', async () => {
    expect((await gallery({ current: 9 })).dialog.open).toBe(false);
    const { host, dialog } = await gallery({ current: 1, pictures: undefined });
    expect([dialog.open, allInside(host, '[part="button"]').length]).toEqual([false, 0]);
  });
});
