// Implements components/confidential-label/spec.md, spec version 0.2.0. Renders the css-elements confidential label inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';

const LEVELS: ReadonlySet<string> = new Set(['confidential', 'restricted']);

/**
 * A confidential label states the handling level of a page, a report, or an export, in words and with a lock icon.
 * The `level` attribute is `confidential` or `restricted`, and the element writes the word. The handling instruction
 * is the `note` attribute. The `block` attribute spans the width of the page or the section.
 *
 * @part base - The label.
 * @part icon - The lock icon.
 * @part level - The handling level in words.
 * @part note - The handling instruction, when `note` is set.
 */
@Component({
  tag: 'cf-confidential-label',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'confidential-label.css', 'confidential-label.host.css'],
  shadow: true,
})
export class CfConfidentialLabel {
  @Element() host!: HTMLElement;

  /** The handling level: confidential or restricted. */
  @Prop({ reflect: true }) level: 'confidential' | 'restricted' = 'confidential';
  /** The handling instruction. */
  @Prop() note = '';
  /** Spans the width of the page or the section. */
  @Prop({ reflect: true }) block = false;

  render() {
    const level = LEVELS.has(this.level) ? this.level : 'confidential';
    const classes = {
      'cf-confidential-label': true,
      [`cf-confidential-label--${level}`]: level !== 'confidential',
      'cf-confidential-label--block': this.block,
    };
    return (
      <p part="base" class={classes}>
        <Icon name="lock" class="cf-confidential-label__icon" />
        <span part="level" class="cf-confidential-label__level">
          {textOf(this.host, level)}
        </span>
        {this.note ? (
          <span part="note" class="cf-confidential-label__note">
            {this.note}
          </span>
        ) : null}
      </p>
    );
  }
}
