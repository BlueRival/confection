// A source reference line names, on one line, the source or the rule behind the statement above it.
import { Component, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';

/**
 * A source reference line names, on one line, the source or the rule behind the statement above it. The label and
 * the reference are attributes. The reference is a link when `href` is set.
 *
 * @part base - The line.
 * @part icon - The document icon.
 * @part label - The word that says what the reference is.
 * @part reference - The cite element that holds the reference.
 * @part link - The link, when `href` is set.
 */
@Component({
  tag: 'cf-source-reference-line',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'source-reference-line.css',
    'source-reference-line.host.css',
  ],
  shadow: true,
})
export class CfSourceReferenceLine {
  /** Draws a rule above the line. */
  @Prop({ reflect: true }) ruled = false;
  /** Shows the document icon before the label. */
  @Prop({ reflect: true }) icon = false;
  /** The word that says what the reference is, such as "Source". */
  @Prop() label = '';
  /** The source or the rule that is named. */
  @Prop() reference = '';
  /** The address the reference links to. Without it the reference is plain text. */
  @Prop() href = '';

  render() {
    return (
      <p part="base" class={{ 'cf-source-reference-line': true, 'cf-source-reference-line--ruled': this.ruled }}>
        {this.icon ? <Icon name="document" class="cf-source-reference-line__icon" /> : null}
        <span part="label" class="cf-source-reference-line__label">
          {this.label}
        </span>
        <cite part="reference" class="cf-source-reference-line__reference">
          {this.href ? (
            <a part="link" href={this.href}>
              {this.reference}
            </a>
          ) : (
            this.reference
          )}
        </cite>
      </p>
    );
  }
}
