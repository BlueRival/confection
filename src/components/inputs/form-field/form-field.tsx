// A form field joins a label, a hint, an error message, and one native control. It renders the form field inside its shadow
// root and joins its label, hint, and error to the native control between the tags.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { NativeControl } from '../../../shared/form-control';
import { textOf } from '../../../shared/language/language';

const CONTROLS = 'input, select, textarea';

const isControl = (element: Element): element is NativeControl => element.matches(CONTROLS);

/**
 * A form field joins a label, a hint, an error message, and one native control into one unit. The control is the
 * content between the tags. A reference by id cannot cross a shadow root, so the field gives the control its
 * accessible name with `aria-label` and its description with `aria-description`, and sets `aria-invalid` for an
 * error. A control that already has its own label or its own value for one of these keeps it. With `group`, the field
 * holds several controls, such as checkboxes, under one question: it becomes a group named by the label.
 *
 * @slot - The control: a native input, select, or textarea. With `group`, the set of controls.
 * @part base - The field.
 * @part label - The label, or the question of a group.
 * @part optional - The "(optional)" mark.
 * @part hint - The help the user needs before answering.
 * @part error - The error message.
 * @part control - The wrapper of the controls of a group.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-form-field',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'form-field.css',
    '../../feedback/inline-message/inline-message.css',
    'form-field.host.css',
  ],
  shadow: true,
})
export class CfFormField {
  @Element() host!: HTMLElement;

  /** The text of the label, or the question of a group. */
  @Prop() label = '';
  /** Help text under the label. */
  @Prop() hint = '';
  /** States the problem and the fix. Makes the field invalid. */
  @Prop({ reflect: true }) error = '';
  /** Adds "(optional)" to the label. */
  @Prop({ reflect: true }) optional = false;
  /** Groups several fields under one question, named by the label. */
  @Prop({ reflect: true }) group = false;

  // The attributes this field put on a control, so it can take them off again.
  private readonly owned = new Map<Element, Set<string>>();

  disconnectedCallback(): void {
    this.unwire();
  }

  // The native controls between the tags.
  get controls(): NativeControl[] {
    const slot = this.host.shadowRoot?.querySelector('slot');
    const assigned = slot ? slot.assignedElements({ flatten: true }) : [];
    return assigned.flatMap((el) => (isControl(el) ? [el] : [...el.querySelectorAll<NativeControl>(CONTROLS)]));
  }

  componentDidRender(): void {
    this.wire();
  }

  // Sets one attribute on a control. The consumer's own value wins. A null value takes this field's value off.
  private put(control: NativeControl, name: string, value: string | null): void {
    const mine = this.owned.get(control) ?? new Set<string>();
    if (value === null || value === '') {
      if (mine.has(name)) {
        control.removeAttribute(name);
        mine.delete(name);
      }
      return;
    }
    if (control.hasAttribute(name) && !mine.has(name)) {
      return;
    }
    control.setAttribute(name, value);
    mine.add(name);
    this.owned.set(control, mine);
  }

  private wire(): void {
    if (this.group) {
      this.unwire();
      return;
    }
    const description = [this.hint, this.error ? `Error: ${this.error}` : ''].filter(Boolean).join(' ');
    for (const control of this.controls) {
      const named = (control.labels?.length ?? 0) > 0 || control.hasAttribute('aria-labelledby');
      this.put(control, 'aria-label', named ? null : this.label);
      this.put(control, 'aria-description', control.hasAttribute('aria-describedby') ? null : description);
      this.put(control, 'aria-invalid', this.error ? 'true' : null);
    }
  }

  private unwire(): void {
    for (const [control, names] of this.owned) {
      for (const name of names) {
        control.removeAttribute(name);
      }
    }
    this.owned.clear();
  }

  private readonly handleSlotChange = (): void => {
    this.wire();
  };

  // A click on the label puts the user in the control, as a native label does. A checkbox or radio also toggles.
  private readonly focusControl = (): void => {
    const [control] = this.controls;
    if (this.group || !control) {
      return;
    }
    control.focus();
    if (control.type === 'checkbox' || control.type === 'radio') {
      control.click();
    }
  };

  private renderError() {
    return this.error ? (
      <p part="error" role="paragraph" class="cf-inline-message cf-inline-message--error cf-inline-message--plain" id="error">
        <Icon name="error" class="cf-inline-message__icon" />
        <span class="cf-visually-hidden-text">{textOf(this.host, 'errorBefore')}</span>
        {this.error}
      </p>
    ) : null;
  }

  render() {
    const describedBy = [this.hint ? 'hint' : '', this.error ? 'error' : ''].filter(Boolean).join(' ');
    return (
      <div
        part="base"
        class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.error) }}
        role={this.group ? 'group' : undefined}
        aria-labelledby={this.group ? 'label' : undefined}
        aria-describedby={this.group && describedBy ? describedBy : undefined}
      >
        <div part="label" class="cf-form-field__label" id="label" onClick={this.focusControl}>
          {this.label}
          {this.optional
            ? [
                ' ',
                <span part="optional" class="cf-form-field__optional">
                  {textOf(this.host, 'optionalMark')}
                </span>,
              ]
            : null}
        </div>
        {this.hint ? (
          <p part="hint" class="cf-form-field__hint" id="hint">
            {this.hint}
          </p>
        ) : null}
        {this.renderError()}
        {this.group ? (
          <div part="control" class="cf-form-field__control">
            <slot onSlotchange={this.handleSlotChange}></slot>
          </div>
        ) : (
          <slot onSlotchange={this.handleSlotChange}></slot>
        )}
      </div>
    );
  }
}
