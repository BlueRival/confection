// What the media player works out without drawing anything: which controls it has, what a key does, and how a time is written.
import type { MediaChapter, MediaControl, MediaKind, MediaState } from './media-player.types';

/** The speeds to choose from. 1 is the speed it was recorded at. */
export const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;

const SIMPLE: readonly MediaControl[] = ['play', 'time', 'sound'];
const FULL: readonly MediaControl[] = [...SIMPLE, 'skip', 'speed', 'captions', 'chapters', 'quality', 'picture-in-picture', 'full-screen'];
const SETS: Readonly<Record<string, readonly MediaControl[]>> = { none: [], simple: SIMPLE, full: FULL };
// What a kind can have at all. Nothing of the page can steer what is inside a tour.
const OF_KIND: Readonly<Record<MediaKind, readonly MediaControl[]>> = {
  video: FULL,
  audio: FULL.filter((name) => name !== 'picture-in-picture' && name !== 'full-screen'),
  tour: ['full-screen'],
};

const namesIn = (text: string): readonly string[] => text.split(/[\s,]+/u).filter(Boolean);

/** The controls of a player: those of the set, with the ones that are added and without the ones that are left out. */
export function controlsOf(kind: MediaKind, set: string, add: string, leaveOut: string): ReadonlySet<MediaControl> {
  const wanted = new Set<string>([...(SETS[set] ?? SIMPLE), ...namesIn(add)]);
  const unwanted = new Set(namesIn(leaveOut));
  return new Set((OF_KIND[kind] ?? OF_KIND.video).filter((name) => wanted.has(name) && !unwanted.has(name)));
}

const two = (n: number): string => String(n).padStart(2, '0');

/** A time in seconds as a clock shows it: 0:07, 12:30, 1:02:03. */
export function clockText(seconds: number): string {
  const whole = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  const [hours, minutes, rest] = [Math.floor(whole / 3600), Math.floor(whole / 60) % 60, whole % 60];
  return hours > 0 ? `${hours}:${two(minutes)}:${two(rest)}` : `${minutes}:${two(rest)}`;
}

/** The position of the chapter that a time is in, or -1 before the first one. The chapters are in their order. */
export const chapterAt = (chapters: readonly MediaChapter[], time: number): number => chapters.filter(({ start }) => start <= time).length - 1;

/** What a key asks for. `by` is in seconds or in parts of the volume, `to` is a part of the length. */
export type KeyAction =
  | { readonly do: 'play' | 'mute' | 'captions' | 'full-screen' }
  | { readonly do: 'move' | 'volume'; readonly by: number }
  | { readonly do: 'jump'; readonly to: number };

const KEYS: Readonly<Record<string, KeyAction>> = {
  ' ': { do: 'play' },
  k: { do: 'play' },
  m: { do: 'mute' },
  c: { do: 'captions' },
  f: { do: 'full-screen' },
  j: { do: 'move', by: -10 },
  l: { do: 'move', by: 10 },
  arrowleft: { do: 'move', by: -5 },
  arrowright: { do: 'move', by: 5 },
  arrowup: { do: 'volume', by: 0.1 },
  arrowdown: { do: 'volume', by: -0.1 },
};

/** What a key asks for, or nothing when the player does not use it. */
export const actionOf = (key: string): KeyAction | undefined => (/^\d$/u.test(key) ? { do: 'jump', to: Number(key) / 10 } : KEYS[key.toLowerCase()]);

/** What a video or a sound does before the browser has said anything. */
export const AT_REST: MediaState = { time: 0, length: 0, isPlaying: false, volume: 1, speed: 1, hasPicture: false, hasFailed: false };

/** What a video or a sound does now. */
export const stateOf = (media: HTMLMediaElement): MediaState => ({
  time: media.currentTime,
  length: Number.isFinite(media.duration) ? media.duration : 0,
  isPlaying: !media.paused && !media.ended,
  volume: media.muted ? 0 : media.volume,
  speed: media.playbackRate,
  hasPicture: media instanceof HTMLVideoElement && media.videoWidth > 0,
  hasFailed: media.error !== null,
});

/** The words of the captions that show now. A caption may hold marks for the browser, which are left out. */
export const wordsOf = (track: TextTrack): string =>
  [...(track.activeCues ?? [])].map((cue) => (cue instanceof VTTCue ? (cue.getCueAsHTML().textContent ?? '') : '')).join('\n');
