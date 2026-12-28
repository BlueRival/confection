// The row of controls of the media player. It draws what it is told and reports what the reader presses.
import { h } from '@stencil/core';
import type { FunctionalComponent, VNode } from '@stencil/core';
import { fieldText } from '../../../shared/event-target';
import type { DropdownMenuItem } from '../../../shared/dropdown-menu/dropdown-menu.types';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { liveValue } from '../../../shared/live';
import { clockText } from './media-player.helpers';
import type { MediaControl, MediaState } from './media-player.types';

/** A menu of the bar, such as the one of the speeds. The chosen item has the position `chosen`. */
export interface BarMenu {
  readonly name: MediaControl;
  readonly label: string;
  /** What the button shows in place of an icon. */
  readonly text?: string;
  readonly icon?: IconName;
  readonly items: readonly string[];
  readonly chosen: number;
  readonly choose: (position: number) => void;
}

export interface BarProps {
  readonly controls: ReadonlySet<MediaControl>;
  readonly state: MediaState;
  readonly menus: readonly BarMenu[];
  readonly isFull: boolean;
  /** Gives the text of a name in the language of the page. */
  readonly say: (key: string, values?: Readonly<Record<string, string>>) => string;
  readonly press: (what: MediaControl | 'back' | 'forward' | 'previous' | 'next') => void;
  readonly seek: (time: number) => void;
  readonly setVolume: (volume: number) => void;
  /** Whether there is a thing before and after this one in the playlist. Nothing when there is no playlist. */
  readonly around?: { readonly before: boolean; readonly after: boolean } | undefined;
}

interface ButtonProps {
  readonly part: string;
  readonly label: string;
  readonly icon: IconName;
  readonly text?: string;
  readonly off?: boolean;
  readonly press: () => void;
}

const BarButton: FunctionalComponent<ButtonProps> = ({ part, label, icon, text, off = false, press }) => (
  <button
    key={part}
    part={`${part}-button`}
    class={{ 'cf-button': true, 'cf-button--tertiary': true, 'cf-button--icon-only': !text }}
    type="button"
    aria-label={label}
    aria-disabled={off ? 'true' : undefined}
    onClick={press}
  >
    <Icon name={icon} class="cf-button__icon" />
    {text ? <span aria-hidden="true">{text}</span> : null}
  </button>
);

interface RangeProps {
  readonly part: string;
  readonly label: string;
  readonly value: number;
  readonly max: number;
  readonly step: number;
  readonly said: string;
  readonly change: (value: number) => void;
}

const BarRange: FunctionalComponent<RangeProps> = ({ part, label, value, max, step, said, change }) => (
  <div class={`cf-slider__track cf-media-player__${part}`}>
    <span class="cf-slider__rail" aria-hidden="true"></span>
    <progress class="cf-slider__fill" aria-hidden="true" tabindex={-1} max={max || 1} value={value}></progress>
    <input
      part={`${part}-slider`}
      class="cf-slider__input"
      type="range"
      min={0}
      max={max}
      step={step}
      value={String(value)}
      ref={liveValue(String(value))}
      disabled={max === 0}
      aria-label={label}
      aria-valuetext={said}
      onInput={(event) => change(Number(fieldText(event)))}
    />
  </div>
);

const entryOf =
  (heading: string, chosen: number) =>
  (label: string, position: number): DropdownMenuItem => ({
    label,
    value: String(position),
    type: 'radio',
    checked: position === chosen,
    ...(position === 0 && { heading }),
  });

const Menu: FunctionalComponent<BarMenu> = ({ name, label, text, icon, items, chosen, choose }) => (
  <cf-dropdown-menu
    key={name}
    part={`${name}-menu`}
    variant="tertiary"
    align="end"
    label={text ? `${label}: ${text}` : label}
    show="icon"
    iconStart={icon}
    items={items.map(entryOf(label, chosen))}
    onCf-select={(event: CustomEvent<{ value: string }>) => {
      event.stopPropagation();
      choose(Number(event.detail.value));
    }}
  ></cf-dropdown-menu>
);

const renderMoves = ({ say, press, around, controls }: BarProps): VNode[] => {
  const button = (
    part: 'previous' | 'next' | 'back' | 'forward',
    label: string,
    icon: IconName,
    more: { text?: string; off?: boolean } = {},
  ): VNode => <BarButton part={part} label={label} icon={icon} press={() => press(part)} {...more} />;
  return [
    ...(around
      ? [
          button('previous', say('previous'), 'skip-back', { off: !around.before }),
          button('next', say('next'), 'skip-forward', { off: !around.after }),
        ]
      : []),
    ...(controls.has('skip')
      ? [button('back', say('back10'), 'undo', { text: '10' }), button('forward', say('forward10'), 'redo', { text: '10' })]
      : []),
  ];
};

const renderTime = ({ say, state, seek }: BarProps): VNode => {
  const [now, all] = [clockText(state.time), clockText(state.length)];
  return (
    <div class="cf-media-player__times">
      <BarRange
        part="time"
        label={say('time')}
        value={state.time}
        max={state.length}
        step={0.1}
        said={say('positionOf', { first: now, count: all })}
        change={seek}
      />
      <span part="time" class="cf-media-player__clock" aria-hidden="true">
        {state.length > 0 ? `${now} / ${all}` : now}
      </span>
    </div>
  );
};

const renderSound = ({ say, state, press, setVolume }: BarProps): VNode => (
  <div class="cf-media-player__sound">
    <BarButton
      part="sound"
      label={say(state.volume > 0 ? 'mute' : 'unmute')}
      icon={state.volume > 0 ? 'volume' : 'mute'}
      press={() => press('sound')}
    />
    <BarRange
      part="volume"
      label={say('volume')}
      value={Math.round(state.volume * 100)}
      max={100}
      step={5}
      said={`${Math.round(state.volume * 100)}%`}
      change={(volume) => setVolume(volume / 100)}
    />
  </div>
);

export const Bar: FunctionalComponent<BarProps> = (props) => {
  const { controls, state, menus, isFull, say, press } = props;
  return (
    <div part="controls" class="cf-media-player__bar" role="group" aria-label={say('mediaControls')}>
      {controls.has('play') ? (
        <BarButton
          part="play"
          label={say(state.isPlaying ? 'pause' : 'play')}
          icon={state.isPlaying ? 'pause' : 'play'}
          press={() => press('play')}
        />
      ) : null}
      {renderMoves(props)}
      {controls.has('time') ? renderTime(props) : null}
      {controls.has('sound') ? renderSound(props) : null}
      <div class="cf-media-player__more">
        {menus.map((menu) => (
          <Menu {...menu} />
        ))}
        {controls.has('picture-in-picture') ? (
          <BarButton part="picture-in-picture" label={say('pictureInPicture')} icon="picture-in-picture" press={() => press('picture-in-picture')} />
        ) : null}
        {controls.has('full-screen') ? (
          <BarButton
            part="full-screen"
            label={say(isFull ? 'exitFullScreen' : 'fullScreen')}
            icon={isFull ? 'collapse' : 'expand'}
            press={() => press('full-screen')}
          />
        ) : null}
      </div>
    </div>
  );
};
