// Plays a video, a sound or a virtual tour, with controls in the look of the brand.
import { Component, Element, Event, Listen, Method, Prop, State, Watch, forceUpdate, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { readerOf, textOf } from '../../../shared/language/language';
import { numberText } from '../../../shared/number-text';
import { cssRatio } from '../../../shared/ratio';
import type { Ratio } from '../../../shared/ratio';
import { SlotWatcher } from '../../../shared/slots';
import { Bar } from './media-player.bar';
import type { BarMenu } from './media-player.bar';
import { SPEEDS, actionOf, chapterAt, clockText, controlsOf } from './media-player.helpers';
import type { KeyAction } from './media-player.helpers';
import type { MediaChapter, MediaControl, MediaItem, MediaKind, MediaPlace, MediaQuality, MediaTrack } from './media-player.types';
import { Playback, isMedia } from './playback';
import { canFill, canFloat, fill, float } from './screen';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { tracks: [] as MediaTrack[], chapters: [] as MediaChapter[], qualities: [] as MediaQuality[], playlist: [] as MediaItem[] };

/**
 * A player for a video, a sound, or a virtual tour. Its controls stand under the picture and always show. `controls` chooses how many there are, and `place` where
 * it shows. Nothing plays before the reader asks for it, and only one player of a page plays at a time.
 *
 * With the focus in the player, Space or K plays and pauses, Left and Right go 5 seconds, J and L 10 seconds, Up and Down change the volume, M turns the
 * sound off, C shows captions, F fills the screen, and 0 to 9 go to a tenth of the length.
 *
 * @slot - A player of another site, as an `iframe`. It fills the frame and has its own controls.
 * @slot transcript - The transcript. It is folded until the reader opens it.
 * @fires cf-play - When it plays. `detail.current` is the position in the playlist, counted from 1.
 * @fires cf-pause - When it pauses.
 * @fires cf-end - When it has played to its end.
 * @fires cf-item-change - When another item of the playlist is chosen, by the reader or because the one before it ended.
 * @part base - The figure.
 * @part stage - The picture and the controls. It fills the screen in full screen.
 * @part frame - The box that sets the aspect ratio of the picture.
 * @part media - The element of the browser that plays, or the frame of the tour.
 * @part poster - The picture that shows before it plays.
 * @part start-button - The button over the picture that starts it.
 * @part duration - The length, before it plays.
 * @part words - The captions.
 * @part message - The message when it cannot be played.
 * @part controls - The row of controls.
 * @part play-button - The button that plays and pauses.
 * @part previous-button - The button to the item before in the playlist.
 * @part next-button - The button to the next item in the playlist.
 * @part back-button - The button that goes back 10 seconds.
 * @part forward-button - The button that goes on 10 seconds.
 * @part time-slider - The slider of the time.
 * @part time - The time and the length.
 * @part sound-button - The button that turns the sound off and on.
 * @part volume-slider - The slider of the volume.
 * @part chapters-menu - The menu of the chapters.
 * @part captions-menu - The menu of the captions.
 * @part quality-menu - The menu of the sizes of the video.
 * @part speed-menu - The menu of the speeds.
 * @part picture-in-picture-button - The button that shows the video in a small window.
 * @part full-screen-button - The button that fills the screen.
 * @part caption - The region under the player: the title, the description and the transcript.
 * @part title - The heading element.
 * @part description - The description.
 * @part transcript - The link to the transcript, or the transcript.
 * @part playlist - The list of the items.
 * @part item - The button of an item of the playlist.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-media-player',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    '../../actions/link/link.css',
    '../../content/heading/heading.css',
    '../../data-display/details/details.css',
    '../../inputs/slider/slider.css',
    '../../text-styles/caption-text/caption-text.css',
    'media-player.css',
    'media-player.host.css',
  ],
  shadow: true,
})
export class CfMediaPlayer {
  @Element() host!: HTMLElement;

  /** What it plays: video, audio, or tour, which is a page of its own such as a virtual walk through a building. */
  @Prop({ reflect: true }) kind: MediaKind = 'video';
  /** The address of the file, the stream, or the page of the tour. */
  @Prop() src = '';
  /** How many controls it has: none, simple (play, time, sound), or full, which adds steps of 10 seconds, speed, captions, chapters, quality, picture in picture and full screen. A control without anything to choose is left out. */
  @Prop({ reflect: true }) controls: 'none' | 'simple' | 'full' = 'simple';
  /** Controls to add to the set, with a space between them: play, time, sound, skip, speed, captions, chapters, quality, picture-in-picture, full-screen. */
  @Prop() withControls = '';
  /** Controls to leave out of the set, with a space between them. The names are those of `with-controls`. */
  @Prop() withoutControls = '';
  /** Where it shows: text (as wide as the text around it), wide (from one edge of the window to the other), lightbox (large over the page when it plays), or full-screen (over the whole screen when it plays). */
  @Prop({ reflect: true }) place: MediaPlace = 'text';
  /** The shape of the picture, as width x height: 16x9, 21x9, 4x3, 3x2, 1x1, 2x3, 3x4, 9x16, or any other two numbers, such as 5x2. */
  @Prop({ reflect: true }) ratio: Ratio = '16x9';
  /** The address of the picture that shows before it plays. */
  @Prop() poster = '';
  /** The length, as the text to show before it plays, such as 4:12. */
  @Prop() duration = '';
  /** The title. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;
  /** A short description. */
  @Prop() description = '';
  /** The text of the link to the transcript. The link is drawn only when this is set. */
  @Prop() transcript = '';
  /** The address of the link to the transcript. */
  @Prop() transcriptHref = '#';
  /** The captions: a list of `{ src, language, label, default }`. `src` is a file in the WebVTT format from the same site. */
  @Prop({ mutable: true }) tracks: MediaTrack[] = [];
  /** Places to jump to: a list of `{ start, label }` in their order. `start` is in seconds. */
  @Prop({ mutable: true }) chapters: MediaChapter[] = [];
  /** The same video in several sizes: a list of `{ label, src }`, the best one for most readers first. */
  @Prop({ mutable: true }) qualities: MediaQuality[] = [];
  /** Several things to play after each other: a list of `{ src, heading, description, duration, poster, tracks, chapters, qualities }`. It takes the place of the settings with these names. */
  @Prop({ mutable: true }) playlist: MediaItem[] = [];
  /** The position of the item of the playlist, counted from 1. */
  @Prop({ reflect: true, mutable: true }) current = 1;
  /** Starts again at the end. */
  @Prop({ reflect: true }) loop = false;
  /** Starts with the sound off. */
  @Prop({ reflect: true }) muted = false;

  /** Whether the reader has started it. Until then the poster shows. */
  @State() hasStarted = false;
  @State() isFull = false;
  /** Whether the lightbox is open, for a player that shows in one. */
  @State() isOpen = false;
  @State() quality = 0;
  /** The position of the captions that show, or -1. */
  @State() captions = -1;
  /** When it plays. `detail.current` is the position in the playlist, counted from 1. */
  @Event({ eventName: 'cf-play', bubbles: true, composed: true, cancelable: false }) cfPlay!: EventEmitter<{ current: number }>;
  /** When it pauses. */
  @Event({ eventName: 'cf-pause', bubbles: true, composed: true, cancelable: false }) cfPause!: EventEmitter<{ current: number }>;
  /** When it has played to its end. */
  @Event({ eventName: 'cf-end', bubbles: true, composed: true, cancelable: false }) cfEnd!: EventEmitter<{ current: number }>;
  /** When another item of the playlist is chosen, by the reader or because the one before it ended. */
  @Event({ eventName: 'cf-item-change', bubbles: true, composed: true, cancelable: false }) cfItemChange!: EventEmitter<{ current: number }>;

  private stage: HTMLElement | undefined;
  private media: HTMLMediaElement | undefined;
  // True when the button that had the focus is about to go, so the focus moves to the button that plays and pauses.
  private focusWanted = false;
  private captionsWanted = true;
  private readonly slots = new SlotWatcher(() => this.host);
  private readonly playback = new Playback({
    changed: () => forceUpdate(this.host),
    happened: (what) => this.tell(what),
  });

  connectedCallback(): void {
    this.slots.connect();
    this.playback.comeBack();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.playback.leave();
  }

  componentWillRender(): void {
    applyDefaults<CfMediaPlayer>(this, DEFAULTS);
  }

  componentDidRender(): void {
    if (this.captionsWanted) {
      this.captionsWanted = false;
      this.captions = this.item.tracks?.findIndex((track) => track.default) ?? -1;
      this.playback.showCaptions(this.captions);
    }
    if (this.focusWanted) {
      this.focusWanted = false;
      this.stage?.querySelector<HTMLElement>('[part="play-button"], [part="start-button"]')?.focus();
    }
  }

  @Watch('tracks')
  @Watch('playlist')
  readCaptions(): void {
    this.captionsWanted = true;
  }

  @Watch('current')
  changeItem(): void {
    this.quality = 0;
    this.captionsWanted = true;
    this.playback.continueAt(0, this.hasStarted);
  }

  /** Plays it. A browser may refuse when the reader has not pressed anything on the page yet. */
  @Method()
  async play(): Promise<void> {
    this.start();
  }

  /** Pauses it. */
  @Method()
  async pause(): Promise<void> {
    this.playback.pause();
  }

  /** Goes to a time in seconds. */
  @Method()
  async seek(time: number): Promise<void> {
    this.playback.seek(time);
  }

  // What plays now: the item of the playlist, or the settings when there is no playlist.
  private get item(): MediaItem {
    const { src, heading, description, duration, poster, tracks, chapters, qualities } = this;
    return this.playlist?.[this.current - 1] ?? { src, heading, description, duration, poster, tracks, chapters, qualities };
  }

  private get file(): string {
    return this.item.qualities?.[this.quality]?.src ?? this.item.src;
  }

  private readonly say = (key: string, values: Readonly<Record<string, string>> = {}): string => textOf(this.host, key, values);

  private tell(what: 'play' | 'pause' | 'end'): void {
    const detail = { current: this.current };
    if (what === 'play') {
      this.hasStarted = true;
      this.cfPlay.emit(detail);
    } else if (what === 'pause') {
      this.cfPause.emit(detail);
    } else {
      this.cfEnd.emit(detail);
      this.goTo(this.current + 1);
    }
  }

  private goTo(current: number): void {
    if (current !== this.current && this.playlist?.[current - 1]) {
      this.current = current;
      this.cfItemChange.emit({ current });
    }
  }

  private start(): void {
    this.focusWanted = !this.hasStarted && this.place !== 'lightbox';
    this.hasStarted = true;
    this.isOpen = this.place === 'lightbox';
    this.playback.play();
    if (this.place === 'full-screen' && !this.isFull) {
      this.toggleFull();
    }
  }

  private readonly handleStart = (event: MouseEvent): void => {
    if (event.currentTarget instanceof HTMLElement) {
      // Safari does not focus a button that is clicked, and the lightbox gives the focus back to what has it now.
      event.currentTarget.focus();
    }
    if (this.playback.state.isPlaying) {
      this.playback.pause();
    } else {
      this.start();
    }
  };

  private readonly toggleFull = (): void => fill(this.stage, this.media, this.isFull);

  private readonly handleFull = (): void => {
    this.isFull = document.fullscreenElement !== null;
  };

  // The event of the lightbox stays inside: this player has an event of the same name.
  private readonly handleLightbox = (event: CustomEvent<{ current: number }>): void => {
    event.stopPropagation();
    this.isOpen = event.detail.current > 0;
  };

  private readonly press = (what: MediaControl | 'back' | 'forward' | 'previous' | 'next'): void => {
    const { playback } = this;
    const actions: Readonly<Record<string, () => void>> = {
      play: () => (playback.state.isPlaying ? playback.pause() : this.start()),
      sound: () => playback.toggleSound(),
      back: () => playback.seek(playback.state.time - 10),
      forward: () => playback.seek(playback.state.time + 10),
      previous: () => this.goTo(this.current - 1),
      next: () => this.goTo(this.current + 1),
      'picture-in-picture': () => float(this.media),
      'full-screen': this.toggleFull,
    };
    actions[what]?.();
  };

  private readonly showCaptions = (position: number): void => {
    this.captions = position;
    this.playback.showCaptions(position);
  };

  private readonly pickQuality = (position: number): void => {
    if (position !== this.quality) {
      this.playback.continueAt(this.playback.state.time, this.playback.state.isPlaying);
      this.quality = position;
    }
  };

  // Only the keys pressed in the stage: the playlist and the transcript have their own.
  // The keys of a menu belong to the menu, those of the volume to its slider, and Space and Enter to the button that has the focus.
  @Listen('keydown')
  handleKeydown(event: KeyboardEvent): void {
    const path = event.composedPath();
    const depth = this.stage ? path.indexOf(this.stage) : -1;
    const isIn = (selector: string): boolean => path.slice(0, depth).some((one) => one instanceof HTMLElement && one.matches(selector));
    const isTaken = event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || this.kind === 'tour';
    const isOwn = isIn('cf-dropdown-menu, [part="volume-slider"]') || (event.key === ' ' && isIn('button'));
    const action = depth < 0 || isTaken || isOwn ? undefined : actionOf(event.key);
    if (action) {
      event.preventDefault();
      this.act(action);
    }
  }

  private act(action: KeyAction): void {
    const { playback } = this;
    const { time, length, volume } = playback.state;
    if (action.do === 'move') {
      playback.seek(time + action.by);
    } else if (action.do === 'volume') {
      playback.setVolume(volume + action.by);
    } else if (action.do === 'jump') {
      playback.seek(length * action.to);
    } else if (action.do === 'captions') {
      this.showCaptions(this.captions < 0 && this.item.tracks?.length ? 0 : -1);
    } else {
      this.press(action.do === 'mute' ? 'sound' : action.do);
    }
  }

  // The controls that have something to do here.
  private get shownControls(): ReadonlySet<MediaControl> {
    const controls = new Set(controlsOf(this.kind, this.controls, this.withControls, this.withoutControls));
    if (this.place === 'lightbox' || !canFill(this.media)) {
      controls.delete('full-screen');
    }
    if (!canFloat()) {
      controls.delete('picture-in-picture');
    }
    return controls;
  }

  private get menus(): readonly BarMenu[] {
    const { tracks = [], chapters = [], qualities = [] } = this.item;
    const { time, speed } = this.playback.state;
    const speeds = SPEEDS.map((one) => `${numberText(one, readerOf(this.host))}x`);
    const all: readonly (BarMenu & { readonly isUseful: boolean })[] = [
      {
        name: 'chapters',
        label: this.say('chapters'),
        icon: 'list',
        items: chapters.map(({ start, label }) => `${clockText(start)} ${label}`),
        chosen: chapterAt(chapters, time),
        choose: (position) => this.playback.seek(chapters[position]?.start ?? 0),
        isUseful: chapters.length > 0,
      },
      {
        name: 'captions',
        label: this.say('captions'),
        icon: 'captions',
        items: [this.say('off'), ...tracks.map(({ label }) => label)],
        chosen: this.captions + 1,
        choose: (position) => this.showCaptions(position - 1),
        isUseful: tracks.length > 0,
      },
      {
        name: 'quality',
        label: this.say('quality'),
        text: qualities[this.quality]?.label ?? '',
        icon: 'settings',
        items: qualities.map(({ label }) => label),
        chosen: this.quality,
        choose: this.pickQuality,
        isUseful: qualities.length > 1,
      },
      {
        name: 'speed',
        label: this.say('playbackSpeed'),
        text: `${numberText(speed, readerOf(this.host))}x`,
        icon: 'clock',
        items: speeds,
        chosen: SPEEDS.findIndex((one) => one === speed),
        choose: (position) => this.playback.setSpeed(SPEEDS[position] ?? 1),
        isUseful: true,
      },
    ];
    const controls = this.shownControls;
    return all.filter(({ name, isUseful }) => isUseful && controls.has(name)).map(({ isUseful: _isUseful, ...menu }) => menu);
  }

  private readonly holdMedia = (media?: HTMLMediaElement): void => {
    this.media = media;
    this.playback.follow(media);
  };

  private renderMedia(): VNode | null {
    const { tracks = [], heading } = this.item;
    if (this.kind === 'tour') {
      const isShown = this.hasStarted || !this.item.poster;
      return isShown && this.file ? (
        <iframe
          part="media"
          class="cf-media-player__media"
          src={this.file}
          title={heading || this.file}
          loading="lazy"
          allow="fullscreen; gyroscope; accelerometer; xr-spatial-tracking"
          allowFullScreen
        ></iframe>
      ) : null;
    }
    const Media = this.kind === 'audio' ? 'audio' : 'video';
    return (
      <Media
        part="media"
        class={{ 'cf-media-player__media': true, 'cf-media-player__media--sound': this.kind === 'audio' }}
        src={this.file || undefined}
        preload="metadata"
        playsInline
        loop={this.loop}
        muted={this.muted}
        aria-label={heading || undefined}
        ref={(media?: HTMLElement) => this.holdMedia(isMedia(media) ? media : undefined)}
      >
        {tracks.map(({ src, language, label }) => (
          <track key={src} kind="captions" src={src} srclang={language} label={label} />
        ))}
      </Media>
    );
  }

  private renderPoster(): VNode | null {
    return this.item.poster ? <img part="poster" class="cf-media-player__poster" src={this.item.poster} alt="" /> : null;
  }

  private renderDuration(): VNode | null {
    return this.item.duration ? (
      <span part="duration" class="cf-media-player__duration">
        {this.item.duration}
      </span>
    ) : null;
  }

  // The button over the picture. It goes when it plays, unless there is no other button to pause it.
  private renderStart(): VNode | null {
    const { isPlaying } = this.playback.state;
    const isOnlyButton = this.kind !== 'tour' && !this.shownControls.has('play');
    const isFirst = !this.hasStarted && this.place !== 'lightbox';
    const isNeeded = this.kind === 'tour' ? isFirst && Boolean(this.item.poster) : isFirst || isOnlyButton;
    return this.file && isNeeded ? this.renderStartButton(isPlaying) : null;
  }

  private renderStartButton(isPlaying: boolean): VNode {
    const name = [this.say(isPlaying ? 'pause' : 'play'), this.item.heading].filter(Boolean).join(': ');
    return (
      <button part="start-button" class="cf-media-player__start" type="button" aria-label={name} onClick={this.handleStart}>
        {isPlaying ? null : (
          <span class="cf-media-player__mark">
            <Icon name="play" class="cf-media-player__mark-icon" />
          </span>
        )}
      </button>
    );
  }

  private renderFrame(): VNode {
    const isOther = this.slots.has();
    const isCovered = !this.hasStarted || (this.kind !== 'tour' && !this.playback.state.hasPicture);
    return (
      <div part="frame" class="cf-media-player__frame">
        {isOther ? <slot></slot> : this.renderMedia()}
        {!isOther && isCovered ? this.renderPoster() : null}
        {!isOther && !this.hasStarted ? this.renderDuration() : null}
        {isOther ? null : this.renderStart()}
        {this.kind === 'video' ? this.renderWords() : null}
      </div>
    );
  }

  // In the text there is only the poster, and a press on it opens the player over the page.
  private renderInLightbox(): VNode[] {
    return [
      <div part="frame" class="cf-media-player__frame">
        {this.renderPoster()}
        {this.renderDuration()}
        {this.renderStartButton(false)}
      </div>,
      <cf-lightbox label={this.item.heading} current={this.isOpen ? 1 : 0} onCf-item-change={this.handleLightbox}>
        {this.renderStage()}
      </cf-lightbox>,
    ];
  }

  private renderWords(): VNode | null {
    const { words } = this.playback;
    return words ? (
      <p part="words" class="cf-media-player__words">
        <span>{words}</span>
      </p>
    ) : null;
  }

  private renderBar(): VNode | null {
    const controls = this.shownControls;
    if (controls.size === 0 || this.slots.has()) {
      return null;
    }
    const around = { before: this.current > 1, after: this.current < this.playlist.length };
    return (
      <Bar
        controls={controls}
        state={this.playback.state}
        menus={this.kind === 'tour' ? [] : this.menus}
        isFull={this.isFull}
        say={this.say}
        press={this.press}
        seek={(time: number) => this.playback.seek(time)}
        setVolume={(volume: number) => this.playback.setVolume(volume)}
        around={this.playlist.length > 1 ? around : undefined}
      />
    );
  }

  private renderStage(): VNode {
    const hasFrame = this.kind !== 'audio' || Boolean(this.item.poster) || !this.shownControls.has('play');
    return (
      <div
        part="stage"
        class={{
          'cf-media-player__stage': true,
          'cf-media-player__stage--full': this.isFull,
          'cf-media-player__stage--large': this.place === 'lightbox',
        }}
        ref={(stage) => (this.stage = stage)}
        onFullscreenchange={this.handleFull}
      >
        {hasFrame ? this.renderFrame() : this.renderMedia()}
        {this.playback.state.hasFailed ? (
          <p part="message" class="cf-media-player__message" role="alert">
            <Icon name="error" class="cf-media-player__message-icon" />
            {this.say('mediaFailed')}
          </p>
        ) : null}
        {this.kind === 'audio' ? this.renderWords() : null}
        {this.renderBar()}
      </div>
    );
  }

  private renderTranscript(): VNode[] {
    return [
      this.transcript ? (
        <a part="transcript" class="cf-link cf-media-player__transcript" href={this.transcriptHref || '#'}>
          <Icon name="document" class="cf-media-player__transcript-icon" />
          {this.transcript}
        </a>
      ) : null,
      this.slots.has('transcript') ? (
        <details part="transcript" class="cf-details">
          <summary class="cf-details__summary cf-media-player__summary">
            <Icon name="document" class="cf-media-player__transcript-icon" />
            {this.say('transcript')}
          </summary>
          <slot name="transcript"></slot>
        </details>
      ) : null,
    ].filter((node) => node !== null);
  }

  private renderCaption(): VNode {
    const Heading = headingTag(this.headingLevel);
    const { heading, description } = this.item;
    return (
      <figcaption part="caption" class="cf-media-player__caption">
        {heading ? (
          <Heading part="title" class="cf-heading cf-heading--title-sm">
            {heading}
          </Heading>
        ) : null}
        {description ? (
          <p part="description" class="cf-caption-text">
            {description}
          </p>
        ) : null}
        {this.renderTranscript()}
        {this.playlist.length > 1 ? this.renderPlaylist() : null}
      </figcaption>
    );
  }

  private renderPlaylist(): VNode {
    return (
      <ol part="playlist" class="cf-media-player__playlist" role="list" aria-label={this.say('playlist')}>
        {this.playlist.map(({ heading, src, duration }, index) => (
          <li key={src}>
            <button
              part="item"
              class="cf-media-player__item"
              type="button"
              aria-current={index + 1 === this.current ? 'true' : undefined}
              onClick={() => this.goTo(index + 1)}
            >
              <span class="cf-media-player__item-name">{heading || src}</span>
              {duration ? <span class="cf-media-player__item-duration">{duration}</span> : null}
            </button>
          </li>
        ))}
      </ol>
    );
  }

  render() {
    return (
      <figure
        part="base"
        class={{ 'cf-media-player': true, 'cf-media-player--wide': this.place === 'wide' }}
        style={{ '--_ratio': cssRatio(this.ratio) }}
      >
        {this.place === 'lightbox' ? this.renderInLightbox() : this.renderStage()}
        {this.renderCaption()}
      </figure>
    );
  }
}
