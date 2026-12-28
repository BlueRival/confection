import type { Ratio } from '../../../shared/ratio';

/** What the player plays: a video, a sound, or a page of its own such as a virtual tour. */
export type MediaKind = 'video' | 'audio' | 'tour';

/** One control of the player. */
export type MediaControl = 'play' | 'time' | 'sound' | 'skip' | 'speed' | 'captions' | 'chapters' | 'quality' | 'picture-in-picture' | 'full-screen';

/** Captions in one language: a file in the WebVTT format. `default` shows them from the start. */
export interface MediaTrack {
  src: string;
  /** The language of the captions, such as `en` or `es`. */
  language: string;
  /** The name of the language as the reader chooses it, such as "English". */
  label: string;
  default?: boolean;
}

/** A place in a video or a sound that the reader can jump to. `start` is in seconds. */
export interface MediaChapter {
  start: number;
  label: string;
}

/** The same video in another size, such as "1080p". */
export interface MediaQuality {
  label: string;
  src: string;
}

/** One thing to play. */
export interface MediaItem {
  src: string;
  heading?: string;
  description?: string;
  /** The length, as the text to show before it plays. */
  duration?: string;
  poster?: string;
  tracks?: MediaTrack[];
  chapters?: MediaChapter[];
  qualities?: MediaQuality[];
}

/** Where the player shows. */
export type MediaPlace = 'text' | 'wide' | 'lightbox' | 'full-screen';

/** What a video or a sound does at the moment, as the browser says it. */
export interface MediaState {
  readonly time: number;
  /** The length in seconds, or 0 while it is not known, and for a live stream. */
  readonly length: number;
  readonly isPlaying: boolean;
  /** From 0 to 1. A sound that is off has 0. */
  readonly volume: number;
  readonly speed: number;
  /** Whether there is anything to see. A sound has nothing. */
  readonly hasPicture: boolean;
  readonly hasFailed: boolean;
}

export type { Ratio };
