import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { allInside, click, heard, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import '../../overlays/modal-dialog/modal-dialog.tsx';
import '../lightbox/lightbox.tsx';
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

// A gallery, and the lightbox in it.
async function gallery(settings: Record<string, SettingValue> = {}) {
  const host = await mountElement<GalleryHost>('cf-image-gallery', { pictures: PICTURES, ...settings });
  return { host, lightbox: inside<GalleryHost>(host, '[part="lightbox"]') };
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

  it('opens the picture that is pressed, and gives the lightbox all of them with their captions', async () => {
    const { host, lightbox } = await gallery();
    const changes = heard(host, 'cf-picture-change');
    await click(present(allInside(host, '[part="button"]')[2]));
    expect([lightbox.current, changes]).toEqual([3, [{ current: 3 }]]);
    const items = [...lightbox.children].map((item) => ['src', 'alt', 'data-caption'].map((name) => item.getAttribute(name)));
    expect(items).toEqual([
      ['/a.jpg', 'A harbor', 'The harbor.'],
      ['/b.jpg', 'A bridge', null],
      ['/c.jpg', 'A market', 'The market.'],
    ]);
  });

  it('follows the lightbox, with one event of its own for each change', async () => {
    const { host, lightbox } = await gallery({ current: 1 });
    const changes = heard(host, 'cf-picture-change');
    const inner = heard(host, 'cf-item-change');
    await press(inside(lightbox, '[part="dialog"]'), 'ArrowRight');
    expect(host.current).toBe(2);
    await inside<HTMLElement & { close(): Promise<void> }>(lightbox, '[part="dialog"]').close();
    await rendered();
    await rendered();
    expect([host.current, changes, inner]).toEqual([0, [{ current: 2 }, { current: 0 }], []]);
  });

  it('shows captions in the list only when asked', async () => {
    expect(textsOf((await gallery()).host, 'li [part="caption"]')).toEqual([]);
    expect(textsOf((await gallery({ captions: true })).host, 'li [part="caption"]')).toEqual(['The harbor.', 'The market.']);
  });

  it('lists nothing while the pictures have not loaded yet', async () => {
    const { host, lightbox } = await gallery({ current: 1, pictures: undefined });
    expect([allInside(host, '[part="button"]').length, lightbox.children.length]).toEqual([0, 0]);
  });
});
