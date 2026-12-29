import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { allInside, click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import '../lightbox/lightbox.tsx';
import { actionOf, chapterAt, clockText, controlsOf } from './media-player.helpers.ts';
import './media-player.tsx';
import { samples } from './media-player.samples.ts';

interface PlayerHost extends HTMLElement {
  current: number;
  play(): Promise<void>;
  pause(): Promise<void>;
  seek(time: number): Promise<void>;
}

// Presses a key in the stage, or in one of its parts. The DOM here sends no event out of a component, so the player gets it with the path it took.
const keyIn = (host: HTMLElement, from: HTMLElement[], key: string, more: KeyboardEventInit = {}): Promise<Event> => {
  const event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, composed: true, key, ...more });
  Object.defineProperty(event, 'composedPath', { value: () => [...from, inside(host, '[part="stage"]'), host] });
  return send(host, event);
};

// The DOM of the specs plays nothing. This mock keeps what the player asks for and says so by the events of a browser.
beforeEach(() => {
  const { prototype } = HTMLMediaElement;
  const playing = new WeakSet<HTMLMediaElement>();
  vi.spyOn(prototype, 'paused', 'get').mockImplementation(function paused(this: HTMLMediaElement) {
    return !playing.has(this);
  });
  vi.spyOn(prototype, 'duration', 'get').mockReturnValue(100);
  vi.spyOn(prototype, 'play').mockImplementation(async function play(this: HTMLMediaElement) {
    playing.add(this);
    this.dispatchEvent(new Event('play'));
  });
  vi.spyOn(prototype, 'pause').mockImplementation(function pause(this: HTMLMediaElement) {
    if (playing.delete(this)) {
      this.dispatchEvent(new Event('pause'));
    }
  });
});
afterEach(() => vi.restoreAllMocks());

// The player lets go of its file a moment after it left.
const later = (): Promise<void> => new Promise((done) => setTimeout(done, 5));

const VIDEO = { src: '/a.mp4', heading: 'The ridge', poster: '/a.jpg', duration: '1:40' };

async function player(settings: Record<string, SettingValue> = {}, html = '') {
  const host = await mountElement<PlayerHost>('cf-media-player', { ...VIDEO, ...settings }, html);
  const media = (): HTMLMediaElement => inside<HTMLMediaElement>(host, '[part="media"]');
  const button = (name: string): HTMLElement => inside(host, `[part="${name}-button"]`);
  const loaded = async (): Promise<void> => {
    await send(media(), new Event('loadedmetadata'));
    await send(media(), new Event('durationchange'));
  };
  await loaded();
  return { host, media, button, loaded };
}

describe('what the player works out', () => {
  it('has the controls of the set, with those that are added and without those that are left out', () => {
    expect([...controlsOf('video', 'simple', '', '')]).toEqual(['play', 'time', 'sound']);
    expect([...controlsOf('video', 'none', 'captions full-screen', '')]).toEqual(['captions', 'full-screen']);
    expect(controlsOf('video', 'full', '', 'speed quality').has('speed')).toBe(false);
    expect([...controlsOf('tour', 'full', '', '')]).toEqual(['full-screen']);
    expect(controlsOf('audio', 'full', '', '').has('picture-in-picture')).toBe(false);
  });

  it('writes a time as a clock does', () => {
    expect([0, 7.9, 750, 3723, Number.NaN, -1].map(clockText)).toEqual(['0:00', '0:07', '12:30', '1:02:03', '0:00', '0:00']);
  });

  it('finds the chapter that a time is in', () => {
    const chapters = [3, 10].map((start) => ({ start, label: '' }));
    expect([0, 3, 9, 10, 99].map((time) => chapterAt(chapters, time))).toEqual([-1, 0, 0, 1, 1]);
  });

  it('knows what a key asks for, in either case', () => {
    expect([actionOf('K'), actionOf('5'), actionOf('ArrowLeft'), actionOf('x')]).toEqual([
      { do: 'play' },
      { do: 'jump', to: 0.5 },
      { do: 'move', by: -5 },
      undefined,
    ]);
  });
});

describe('a player', () => {
  it('shows the length of a sound that had loaded before the player started, as on a page from a server', async () => {
    vi.spyOn(HTMLMediaElement.prototype, 'readyState', 'get').mockReturnValue(1);
    const host = await mountElement('cf-media-player', { ...VIDEO });
    await rendered();
    expect(inside(host, '[part="time"]').textContent).toContain('1:40');
  });

  it('shows the poster and the length until it plays, and then says so', async () => {
    const { host, button } = await player();
    const plays = heard(host, 'cf-play');
    expect([textsOf(host, '[part="duration"]'), button('start').getAttribute('aria-label')]).toEqual([['1:40'], 'Play: The ridge']);
    await click(button('start'));
    expect([allInside(host, '[part="start-button"]'), textsOf(host, '[part="duration"]'), plays]).toEqual([[], [], [{ current: 1 }]]);
    expect(button('play').getAttribute('aria-label')).toBe('Pause');
    await host.pause();
    await rendered();
    expect(button('play').getAttribute('aria-label')).toBe('Play');
  });

  it('keeps the picture as the button when it has no other one', async () => {
    const { host, button } = await player({ controls: 'none' });
    await click(button('start'));
    expect([button('start').getAttribute('aria-label'), allInside(host, '[part="controls"]')]).toEqual(['Pause: The ridge', []]);
    await click(button('start'));
    expect(button('start').getAttribute('aria-label')).toBe('Play: The ridge');
  });

  it('stops the other players of the page', async () => {
    const one = await player();
    const two = await player();
    two.host.parentElement?.append(one.host);
    await rendered();
    const pauses = heard(one.host, 'cf-pause');
    await one.host.play();
    await two.host.play();
    expect([pauses.length, one.media().paused, two.media().paused]).toEqual([1, true, false]);
  });

  describe('that is taken off the page', () => {
    it('lets go of its file, and has it again at the same time when it comes back', async () => {
      const load = vi.spyOn(HTMLMediaElement.prototype, 'load').mockReturnValue();
      const { host, media, loaded } = await player();
      const page = host.parentElement;
      media().currentTime = 42;
      host.remove();
      await later();
      expect([media().hasAttribute('src'), load.mock.contexts.filter((one) => one === media()).length]).toEqual([false, 1]);
      media().currentTime = 0;
      page?.append(host);
      await loaded();
      expect([media().getAttribute('src'), media().currentTime, media().paused]).toEqual(['/a.mp4', 42, true]);
    });

    it('keeps its file when it only moves to another place', async () => {
      const load = vi.spyOn(HTMLMediaElement.prototype, 'load').mockReturnValue();
      const { host, media } = await player();
      const page = host.parentElement;
      host.remove();
      page?.append(host);
      await later();
      expect([media().getAttribute('src'), load.mock.contexts.includes(media())]).toEqual(['/a.mp4', false]);
    });

    it('starts a new file at its beginning when it got one meanwhile', async () => {
      vi.spyOn(HTMLMediaElement.prototype, 'load').mockReturnValue();
      const { host, media, loaded } = await player();
      const page = host.parentElement;
      media().currentTime = 42;
      host.remove();
      await later();
      media().currentTime = 0;
      page?.append(host);
      Object.assign(host, { src: '/b.mp4' });
      await rendered();
      await loaded();
      expect([media().getAttribute('src'), media().currentTime]).toEqual(['/b.mp4', 0]);
    });
  });

  it('goes to a time with the slider, the buttons and the method, and stays inside the length', async () => {
    const { host, media, button } = await player({ controls: 'full' });
    const slider = inside<HTMLInputElement>(host, '[part="time-slider"]');
    slider.value = '42';
    await send(slider, new Event('input', { bubbles: true }));
    expect([media().currentTime, slider.getAttribute('aria-valuetext'), textsOf(host, '[part="time"]')]).toEqual([
      42,
      '0:42 of 1:40',
      ['0:42 / 1:40'],
    ]);
    await click(button('forward'));
    await click(button('back'));
    await click(button('back'));
    expect(media().currentTime).toBe(32);
    await host.seek(500);
    expect(media().currentTime).toBe(100);
  });

  it('turns the sound off, and on again as loud as it was', async () => {
    const { media, button } = await player();
    media().volume = 0.4;
    await send(media(), new Event('volumechange'));
    await click(button('sound'));
    await send(media(), new Event('volumechange'));
    expect([media().muted, button('sound').getAttribute('aria-label')]).toEqual([true, 'Turn the sound on']);
    await click(button('sound'));
    expect([media().muted, media().volume]).toEqual([false, 0.4]);
  });

  it('answers the keys, and leaves those of the browser, a button and the volume alone', async () => {
    const { host, media, button } = await player();
    await keyIn(host, [], 'ArrowRight');
    await keyIn(host, [], 'l');
    await keyIn(host, [], 'ArrowLeft');
    expect(media().currentTime).toBe(10);
    await keyIn(host, [], 'k');
    expect(media().paused).toBe(false);
    await keyIn(host, [], '5');
    expect(media().currentTime).toBe(50);
    await keyIn(host, [inside(host, '[part="volume-slider"]')], 'ArrowRight');
    await keyIn(host, [], 'ArrowRight', { altKey: true });
    expect([media().currentTime, (await keyIn(host, [button('sound')], ' ')).defaultPrevented]).toEqual([50, false]);
  });

  it('says when a file cannot be played', async () => {
    const { host, media } = await player();
    vi.spyOn(media(), 'error', 'get').mockReturnValue({ code: 4 } as MediaError);
    await send(media(), new Event('error'));
    expect(textsOf(host, '[role="alert"]')).toEqual(['This cannot be played. Try again later.']);
  });
});

interface MenuHost extends HTMLElement {
  items: { label: string; checked: boolean }[];
}
const pick = (host: HTMLElement, name: string, position: number): Promise<Event> =>
  send(inside(host, `[part="${name}-menu"]`), new CustomEvent('cf-select', { bubbles: true, detail: { value: String(position) } }));
const menuOf = (host: HTMLElement, name: string): MenuHost => inside<MenuHost>(host, `[part="${name}-menu"]`);

describe('the menus of a player', () => {
  it('show only what there is to choose', async () => {
    const { host } = await player({ controls: 'full' });
    expect(allInside(host, 'cf-dropdown-menu').map((menu) => menu.getAttribute('part'))).toEqual(['speed-menu']);
  });

  it('go to a chapter and change the speed', async () => {
    const chapters = [
      { start: 0, label: 'The valley' },
      { start: 60, label: 'The top' },
    ];
    const { host, media } = await player({ controls: 'full', chapters });
    expect(menuOf(host, 'chapters').items.map(({ label, checked }) => [label, checked])).toEqual([
      ['0:00 The valley', true],
      ['1:00 The top', false],
    ]);
    const choices = heard(host, 'cf-select');
    await pick(host, 'chapters', 1);
    await pick(host, 'speed', 4);
    expect([media().currentTime, media().playbackRate, choices]).toEqual([60, 1.5, []]);
  });

  it('go on at the same time in another size', async () => {
    const qualities = ['720p', '1080p'].map((label) => ({ label, src: `/${label}.mp4` }));
    const { host, media, loaded } = await player({ controls: 'full', qualities });
    expect(media().getAttribute('src')).toBe('/720p.mp4');
    await host.play();
    await host.seek(33);
    await pick(host, 'quality', 1);
    media().currentTime = 0;
    await loaded();
    expect([media().getAttribute('src'), media().currentTime, media().paused]).toEqual(['/1080p.mp4', 33, false]);
  });
});

describe('a playlist', () => {
  const playlist = [1, 2, 3].map((n) => ({ src: `/${n}.mp3`, heading: `Part ${n}`, duration: '0:30' }));

  it('goes on to the next item by itself, and stops after the last one', async () => {
    const { host, media } = await player({ kind: 'audio', playlist, current: 2 });
    const changes = heard(host, 'cf-item-change');
    await host.play();
    await send(media(), new Event('ended'));
    expect([host.current, media().getAttribute('src'), textsOf(host, '[aria-current="true"]')]).toEqual([3, '/3.mp3', ['Part 30:30']]);
    await send(media(), new Event('ended'));
    expect([host.current, changes]).toEqual([3, [{ current: 3 }]]);
  });

  it('plays the item that is pressed, and has buttons to the ones beside it', async () => {
    const { host, button } = await player({ kind: 'audio', playlist });
    expect(button('previous').getAttribute('aria-disabled')).toBe('true');
    await click(allInside(host, '[part="item"]')[2] ?? host);
    expect([host.current, textsOf(host, '[part="title"]'), button('next').getAttribute('aria-disabled')]).toEqual([3, ['Part 3'], 'true']);
    await click(button('previous'));
    expect(host.current).toBe(2);
  });
});

describe('the other things a player holds', () => {
  it('loads a tour only when the reader starts it', async () => {
    const host = await mountElement('cf-media-player', { ...VIDEO, kind: 'tour', src: '/tour' });
    expect(allInside(host, 'iframe')).toEqual([]);
    await click(inside(host, '[part="start-button"]'));
    expect([inside(host, 'iframe').getAttribute('src'), inside(host, 'iframe').getAttribute('title')]).toEqual(['/tour', 'The ridge']);
  });

  it('gives the frame to a player of another site, without controls of its own', async () => {
    const host = await mountElement('cf-media-player', VIDEO, '<iframe title="The ridge"></iframe>');
    expect([allInside(host, '[part="frame"] slot').length, allInside(host, '[part="controls"], [part="start-button"], [part="poster"]')]).toEqual([
      1,
      [],
    ]);
  });

  it('opens in a lightbox, and tells the page nothing of it', async () => {
    const host = await mountElement('cf-media-player', { ...VIDEO, place: 'lightbox' });
    const changes = heard(host, 'cf-item-change');
    const lightbox = inside<HTMLElement & { current: number }>(host, 'cf-lightbox');
    expect(lightbox.current).toBe(0);
    await click(inside(host, '[part="start-button"]'));
    expect(lightbox.current).toBe(1);
    await send(lightbox, new CustomEvent('cf-item-change', { bubbles: true, detail: { current: 0 } }));
    expect([lightbox.current, changes]).toEqual([0, []]);
  });

  it('draws the title at its level, a link to the transcript, and a transcript that is folded', async () => {
    const host = await mountElement(
      'cf-media-player',
      { ...VIDEO, headingLevel: 2, transcript: 'Read it', transcriptHref: '/t' },
      '<p slot="transcript">Words</p>',
    );
    expect([textsOf(host, 'h2'), inside(host, 'a').getAttribute('href'), textsOf(host, 'summary')]).toEqual([['The ridge'], '/t', ['Transcript']]);
  });
});

// Two of the samples have no playlist, and the place shows when it plays. The buttons for full screen and the small window are only there where the browser has them. The words, the message, the sizes and the player of another site are tested above.
checkContract(import.meta.dirname, samples, {
  parts: ['full-screen-button', 'message', 'picture-in-picture-button', 'quality-menu', 'words'],
  slots: [''],
  settings: ['current', 'place', 'withControls', 'withoutControls'],
  classes: ['cf-media-player__message', 'cf-media-player__message-icon', 'cf-media-player__stage--full', 'cf-media-player__words'],
});
