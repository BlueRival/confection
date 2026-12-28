// Implements components/video-embed/spec.md, spec version 0.2.0. Renders the css-elements video embed inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { cssRatio } from '../../../shared/ratio';
import type { Ratio } from '../../../shared/ratio';
import { SlotWatcher } from '../../../shared/slots';

/**
 * A video embed shows a video in a frame that keeps its shape, with its title, a short description, and a link to the transcript
 * under it. The tag loads no video. Without a player, the frame shows a poster with a play mark and the duration.
 * Put an `iframe` or a `video` element between the tags to fill the frame with the player. The player needs its own
 * `title`, because it is a frame.
 *
 * @slot - The player: an `iframe` or a `video` element. It covers the poster.
 * @part base - The figure.
 * @part frame - The box that sets the aspect ratio.
 * @part poster - The region shown when no player is supplied.
 * @part play - The play mark.
 * @part duration - The length of the video.
 * @part caption - The region that holds the title, the description, and the transcript link.
 * @part title - The heading element.
 * @part description - The description.
 * @part transcript - The transcript link.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-video-embed',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../content/heading/heading.css',
    '../../text-styles/caption-text/caption-text.css',
    '../../actions/link/link.css',
    'video-embed.css',
    'video-embed.host.css',
  ],
  shadow: true,
})
export class CfVideoEmbed {
  @Element() host!: HTMLElement;

  /** The title of the video. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;
  /** A short description of the video. */
  @Prop() description = '';
  /** The shape of the frame, as width x height: 16x9, 21x9, 4x3, 3x2, 1x1, 2x3, 3x4, 9x16, or any other two numbers, such as 5x2. */
  @Prop({ reflect: true }) ratio: Ratio = '16x9';
  /** The length of the video, as the text to show on the poster. */
  @Prop() duration = '';
  /** The text of the link to the transcript. The link is drawn only when this is set. */
  @Prop() transcript = '';
  /** The address of the link to the transcript. */
  @Prop() transcriptHref = '#';

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  private renderPoster() {
    return (
      <div part="poster" class="cf-video-embed__poster">
        <span part="play" class="cf-video-embed__play" aria-hidden="true"></span>
        {this.duration ? (
          <span part="duration" class="cf-video-embed__duration">
            {this.duration}
          </span>
        ) : null}
      </div>
    );
  }

  render() {
    const Heading = headingTag(this.headingLevel);
    return (
      <figure part="base" class="cf-video-embed">
        <div part="frame" class="cf-video-embed__frame" style={{ '--_ratio': cssRatio(this.ratio) }}>
          {this.slots.has() ? <slot></slot> : this.renderPoster()}
        </div>
        <figcaption part="caption" class="cf-video-embed__caption">
          {this.heading ? (
            <Heading part="title" class="cf-heading cf-heading--title-sm">
              {this.heading}
            </Heading>
          ) : null}
          {this.description ? (
            <p part="description" class="cf-caption-text">
              {this.description}
            </p>
          ) : null}
          {this.transcript ? (
            <a part="transcript" class="cf-link cf-video-embed__transcript" href={this.transcriptHref || '#'}>
              <Icon name="document" class="cf-video-embed__transcript-icon" />
              {this.transcript}
            </a>
          ) : null}
        </figcaption>
      </figure>
    );
  }
}
