// Follows one video or sound element for the player: what it does now, the words of its captions, and what the reader asks of it.
import { AT_REST, stateOf, wordsOf } from './media-player.helpers';
import type { MediaState } from './media-player.types';

/** Whether an element can play. On a server there are no such elements. */
export const isMedia = (one?: HTMLElement | null): one is HTMLMediaElement => Boolean(one && 'play' in one);

// Everything after which the player looks different.
const NEWS = [
  'play',
  'playing',
  'pause',
  'ended',
  'timeupdate',
  'seeked',
  'durationchange',
  'loadeddata',
  'volumechange',
  'ratechange',
  'error',
  'emptied',
];

// The one video or sound of the page that plays. When another one starts, this one stops.
let playing: HTMLMediaElement | null = null;

/** What the player hears of the element that plays. */
export interface PlaybackListener {
  changed(): void;
  happened(what: 'play' | 'pause' | 'end'): void;
}

export class Playback {
  state: MediaState = AT_REST;
  /** The words of the captions that show now. */
  words = '';

  private media: HTMLMediaElement | undefined;
  private listening = new AbortController();
  private reading = new AbortController();
  // Where to go on when another file of the same thing, or the next thing, has loaded.
  private goOn: { readonly time: number; readonly isPlaying: boolean; readonly file?: string } | null = null;
  // The file and the time of an element that left the page.
  private left: { readonly media: HTMLMediaElement; readonly file: string; readonly time: number } | null = null;
  private readonly listener: PlaybackListener;

  constructor(listener: PlaybackListener) {
    this.listener = listener;
  }

  /** Follows an element. The same element again changes nothing, and nothing ends it. */
  readonly follow = (media: HTMLMediaElement | undefined): void => {
    if (media === this.media) {
      return;
    }
    this.listening.abort();
    this.listening = new AbortController();
    this.media = media;
    if (!media) {
      return;
    }
    const { signal } = this.listening;
    for (const name of NEWS) {
      media.addEventListener(name, this.read, { signal });
    }
    media.addEventListener('play', this.handlePlay, { signal });
    media.addEventListener('pause', () => this.listener.happened('pause'), { signal });
    media.addEventListener('ended', () => this.listener.happened('end'), { signal });
    media.addEventListener('loadedmetadata', this.handleLoaded, { signal });
    // On a page from a server, the browser may have loaded the file before the player started. No event comes any more then.
    if (media.readyState > 0) {
      this.read();
    }
  };

  /** Pauses an element that leaves the page, and lets go of its file unless the element is back at once, as after a move. */
  leave(): void {
    this.pause();
    setTimeout(() => {
      const { media } = this;
      const file = media?.getAttribute('src');
      if (media && file && !media.isConnected) {
        this.left = { media, file, time: media.currentTime };
        this.letGo(media);
      }
    });
  }

  // Without this, a browser goes on loading the file and holds it until it clears the element away.
  private letGo(media: HTMLMediaElement): void {
    this.follow(undefined);
    playing = playing === media ? null : playing;
    media.removeAttribute('src');
    media.load();
  }

  /** Gives an element that is back on the page its file again, at the time where it was. */
  comeBack(): void {
    const { left } = this;
    this.left = null;
    if (left) {
      // Only this file goes on there: the page may give the player another one before it has loaded.
      this.goOn = { time: left.time, isPlaying: false, file: left.file };
      this.follow(left.media);
      left.media.setAttribute('src', left.file);
    }
  }

  private readonly read = (): void => {
    if (this.media) {
      this.state = stateOf(this.media);
      this.listener.changed();
    }
  };

  private readonly handlePlay = (): void => {
    if (playing !== this.media) {
      playing?.pause();
      playing = this.media ?? null;
    }
    this.listener.happened('play');
  };

  private readonly handleLoaded = (): void => {
    const { goOn, media } = this;
    this.goOn = null;
    if (goOn && media && (goOn.file ?? media.getAttribute('src')) === media.getAttribute('src')) {
      media.currentTime = goOn.time;
      if (goOn.isPlaying) {
        this.play();
      }
    }
  };

  // A browser may refuse, for example while the file is replaced by another one. The button then still says "Play".
  play(): void {
    this.media?.play().catch(this.read);
  }

  pause(): void {
    this.media?.pause();
  }

  toggle(): void {
    if (this.state.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  /** Goes to a time in seconds, inside the length. */
  seek(time: number): void {
    if (this.media) {
      this.media.currentTime = Math.min(Math.max(time, 0), this.state.length || time);
      this.read();
    }
  }

  /** Sets the volume, from 0 to 1. 0 turns the sound off, and the element keeps how loud it was. */
  setVolume(volume: number): void {
    if (this.media) {
      const next = Math.min(Math.max(Math.round(volume * 100) / 100, 0), 1);
      this.media.muted = next === 0;
      this.media.volume = next || this.media.volume;
    }
  }

  /** Turns the sound off, or on again as loud as it was. */
  toggleSound(): void {
    this.setVolume(this.state.volume > 0 ? 0 : this.media?.volume || 1);
  }

  setSpeed(speed: number): void {
    if (this.media) {
      // Another file keeps the speed as well.
      this.media.defaultPlaybackRate = speed;
      this.media.playbackRate = speed;
    }
  }

  /** Remembers where to go on when the file that comes next has loaded. */
  continueAt(time: number, isPlaying: boolean): void {
    this.goOn = { time, isPlaying };
  }

  /** Shows the captions at a position, or none with -1. The words are drawn by the player and not by the browser, so they have the font of the page. */
  showCaptions(position: number): void {
    this.reading.abort();
    this.reading = new AbortController();
    const tracks = [...(this.media?.textTracks ?? [])];
    tracks.forEach((track, place) => {
      track.mode = place === position ? 'hidden' : 'disabled';
    });
    const read = (): void => {
      const track = tracks[position];
      this.words = track ? wordsOf(track) : '';
      this.listener.changed();
    };
    tracks[position]?.addEventListener('cuechange', read, { signal: this.reading.signal });
    read();
  }
}
