// Implements components/code-block/spec.md, spec version 0.4.0. Renders the css-elements code block inside its shadow root.
import { Component, Element, Method, Prop, State, forceUpdate, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { syntaxPieces } from '../../../shared/syntax';
import { dedent, isWritten, shortenStart } from './code-block.helpers';
import { mutationObserver, resizeObserver } from '../../../shared/observers';
import { textOf } from '../../../shared/language/language';

const COPIED_MS = 2000;

/**
 * A code block shows code or a command as text that scrolls inside itself, with a header that names the file and the
 * language and a button that copies the code. The code is the text between the tags. The file name, the language (the
 * word shown), and the syntax (what colors the code) are attributes. With no syntax the code has no color.
 *
 * @slot - The code, as plain text. The element draws it, so markup between the tags is not shown.
 * @part base - The figure.
 * @part header - The bar that holds the file name, the language, and the copy button. Not drawn with `bare`.
 * @part file - The file name, in the code type, on one line. When it does not fit beside the language and the copy button it is cut at its start and begins with an ellipsis, and its full name is its accessible name and its title. Not drawn with `bare`.
 * @part language - The language, by its plain name, on one line, never shortened.
 * @part copy - The copy button.
 * @part pre - The scroll region, a `pre` element that takes keyboard focus.
 * @part code - The `code` element that holds the text.
 * @part status - The visually hidden region that announces "Copied".
 * @part more - The row under the code that holds the button that shows all lines. Drawn only when the code has more lines than `max-lines`.
 * @part toggle - The button that shows all lines, and then the first lines again.
 */
@Component({
  tag: 'cf-code-block',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    'code-block.css',
    'code-block.host.css',
  ],
  shadow: true,
})
export class CfCodeBlock {
  @Element() host!: HTMLElement;

  /** The name of the file the code is in. */
  @Prop() fileName = '';
  /** The name of the language, such as HTML or Shell. It does not color the code. */
  @Prop() language = '';
  /** The kind of code, which decides the colors of the text. */
  @Prop() syntax = '';
  /** Draws the block without a header. */
  @Prop({ reflect: true }) bare = false;
  /** Leaves out the copy button. */
  @Prop({ reflect: true }) noCopy = false;
  /** The number of lines shown at first. Longer code shows that many lines and a button that shows all. Without it, every line shows. */
  @Prop() maxLines = 0;

  @State() copied = false;
  @State() open = false;

  private timer = 0;
  private readonly observer = mutationObserver(() => forceUpdate(this.host));
  private readonly resizeObserver = resizeObserver(() => this.fitFile());
  private readonly fontsDone = (): void => this.fitFile();

  connectedCallback(): void {
    this.observer.observe(this.host, { childList: true, characterData: true, subtree: true });
    this.resizeObserver.observe(this.host);
    document.fonts?.addEventListener?.('loadingdone', this.fontsDone);
  }

  disconnectedCallback(): void {
    this.observer.disconnect();
    this.resizeObserver.disconnect();
    document.fonts?.removeEventListener?.('loadingdone', this.fontsDone);
    clearTimeout(this.timer);
  }

  componentDidRender(): void {
    this.fitFile();
  }

  // Writes the file name into its place: whole when it fits beside the language and the copy button, else cut at its start (shortenStart) with the full name as its accessible name and its title.
  // The text is written here and not by the template, because the box is measured with each text that is tried; the template draws the box empty and never touches its text.
  private fitFile(): void {
    const file = this.host.shadowRoot?.querySelector('[part="file"]');
    if (!file) {
      return;
    }
    const shown = shortenStart(this.fileName, (text) => {
      file.textContent = text;
      return file.scrollWidth <= file.clientWidth;
    });
    file.textContent = shown;
    if (shown === this.fileName) {
      file.removeAttribute('title');
      file.removeAttribute('aria-label');
    } else {
      file.setAttribute('title', this.fileName);
      file.setAttribute('aria-label', this.fileName);
    }
  }

  /** Writes the code to the clipboard, turns the icon of the button to a check named Copied, and announces it. Nothing changes when the write fails. */
  @Method()
  async copy(): Promise<void> {
    await this.copyCode();
  }

  private async copyCode(): Promise<void> {
    if (!(await isWritten(dedent(this.host.textContent ?? '')))) {
      return;
    }
    this.copied = true;
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => {
      this.copied = false;
    }, COPIED_MS);
  }

  private readonly handleCopy = (): void => {
    void this.copyCode();
  };

  private readonly handleToggle = (): void => {
    this.open = !this.open;
  };

  // The name of the box for assistive technology: the file when there is one, else the language.
  private codeLabel(): string {
    if (this.fileName) {
      return textOf(this.host, 'codeOfFile', { file: this.fileName });
    }
    return this.bare || !this.language ? textOf(this.host, 'code') : textOf(this.host, 'codeOfLanguage', { language: this.language });
  }

  // The code as pieces: a span with the class of its kind for a piece that has a color, and the text itself for the rest. The text of `code` stays the code.
  private pieces(code: string): (string | VNode)[] {
    return syntaxPieces(code, this.syntax).map(({ text, kind }) =>
      kind ? <span class={`cf-code-block__syntax cf-code-block__syntax--${kind}`}>{text}</span> : text,
    );
  }

  // Whether the code has more lines than the block shows at first.
  private isLong(count: number): boolean {
    return this.maxLines > 0 && count > this.maxLines;
  }

  // The row under the code with the button that shows all `count` lines, and then the first lines again. Nothing for code that is not long.
  private more(count: number): VNode | null {
    if (!this.isLong(count)) {
      return null;
    }
    return (
      <div part="more" class="cf-code-block__more">
        <button
          part="toggle"
          type="button"
          class="cf-button cf-button--tertiary cf-button--sm cf-code-block__toggle"
          aria-expanded={this.open ? 'true' : 'false'}
          aria-controls="code"
          onClick={this.handleToggle}
        >
          {this.open ? textOf(this.host, 'showFewerLines') : textOf(this.host, 'showAllLines', { count })}
          <Icon name={this.open ? 'chevron-up' : 'chevron-down'} class="cf-button__icon" />
        </button>
      </div>
    );
  }

  private copyButton(): VNode | null {
    if (this.noCopy) {
      return null;
    }
    return (
      <cf-button
        part="copy"
        class="cf-code-block__copy"
        variant="tertiary"
        size="sm"
        show="icon"
        iconStart={this.copied ? 'check' : 'copy'}
        label={textOf(this.host, this.copied ? 'copied' : 'copy')}
        data-copied={this.copied}
        onClick={this.handleCopy}
      ></cf-button>
    );
  }

  private renderHeader(copyButton: VNode | null): VNode | null {
    if (this.bare || !(this.fileName || this.language || !this.noCopy)) {
      return null;
    }
    return (
      <figcaption part="header" class="cf-code-block__header">
        {this.fileName ? <span part="file" class="cf-code-block__file"></span> : null}
        {this.language ? (
          <span part="language" class="cf-code-block__language">
            {this.language}
          </span>
        ) : null}
        {copyButton}
      </figcaption>
    );
  }

  render() {
    const copyButton = this.copyButton();
    const lines = dedent(this.host.textContent ?? '').split('\n');
    const shown = this.isLong(lines.length) && !this.open ? lines.slice(0, this.maxLines) : lines;
    return (
      <figure part="base" class={{ 'cf-code-block': true, 'cf-code-block--bare': this.bare }}>
        {this.renderHeader(copyButton)}
        <pre part="pre" id="code" class="cf-code-block__pre" tabIndex={0} role="region" aria-label={this.codeLabel()}>
          <code part="code" class="cf-code-block__code">
            {this.pieces(shown.join('\n'))}
          </code>
        </pre>
        {this.bare ? copyButton : null}
        {this.more(lines.length)}
        <p part="status" class="cf-code-block__status" role="status">
          {this.copied ? textOf(this.host, 'copied') : ''}
        </p>
      </figure>
    );
  }
}
