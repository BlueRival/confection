// Implements components/address-entry/spec.md, spec version 0.2.0. Renders the css-elements address entry inside its
// shadow root.
import { AttachInternals, Component, Element, Method, Prop, State, Watch, Event, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { DEFAULT_STATE, EXAMPLE_ZIP, FIELDS, FIELD_COLUMNS, STATES, lineStarts } from './address-entry.helpers';
import type { AddressColumns, AddressErrors, AddressField, AddressValues } from './address-entry.types';
import { savedEntries } from '../../../shared/form-state';
import type { FormValue } from '../../../shared/form-state';
import { ErrorSummary, focusSummary, goToField } from '../../../shared/error-summary/error-summary';
import type { SummaryError } from '../../../shared/error-summary/error-summary';
import { textOf } from '../../../shared/language/language';
import { fieldText } from '../../../shared/event-target';

/**
 * The fields that collect one United States postal address: street, unit, city, state, and ZIP code, in a group named
 * by the legend. The element checks the fields when its form is submitted. When a field has a problem, it stops the
 * submit event, shows an error summary and a message at each field, and moves focus to the summary. The `submit` event
 * of the form reaches the page only for a valid address. The user's text is not changed, and a form submits the five
 * values, trimmed, under the field names (`street`, `unit`, `city`, `state`, `zip`), each with the `name` attribute
 * and a hyphen in front when `name` is set. In a `cf-form` the form does the checking and lists the problems with those of its other fields.
 *
 * @fires input - Native input event, on each change to the text of a field.
 * @fires change - When the user commits a change to a field.
 * @fires cf-address-invalid - When the form is submitted and the address has problems. The submit is stopped. Detail:
 *   `{ errors }`, the messages by field name.
 * @part base - The outer container.
 * @part error-summary - The summary of the problems.
 * @part icon - Each icon it shows.
 * @part group - The fieldset that groups the fields.
 * @part legend - The legend of the group.
 * @part street - The street address field.
 * @part unit - The apartment, suite, or unit field.
 * @part city - The city field.
 * @part state - The state select.
 * @part zip - The ZIP code field.
 */
@Component({
  tag: 'cf-address-entry',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../layout-primitives/form-layout/form-layout.css',
    '../../../shared/error-summary/error-summary.css',
    'address-entry.css',
    'address-entry.host.css',
  ],
  shadow: true,
  formAssociated: true,
})
export class CfAddressEntry {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The text of the legend of the group. Without it, the text `mailingAddress` of the language of the page: "Mailing address" in English. */
  @Prop() legend?: string;
  /** Lets the address stay empty. An address the user has not started has no errors. */
  @Prop({ reflect: true }) optionalAddress = false;
  /** The name the value is sent under with a form. */
  @Prop({ reflect: true }) name = '';
  /** Turns the item off: it cannot be used and the keyboard skips it. */
  @Prop({ reflect: true, mutable: true }) disabled = false;
  /** The values of the address fields: street, unit, city, state, and zip. */
  @Prop({ mutable: true }) values: AddressValues = {};
  /** The problems to show, as messages by field name. */
  @Prop() errors: AddressErrors = {};

  /** The number of columns, from 1 to 12, as a form layout has them. With 1 every field has its own line. */
  @Prop({ reflect: true }) columns = 12;
  /** How many of the columns each field takes, by field name. A field that is left out keeps its usual number: 12 for `street` and `unit`, 5 for `city`, 4 for `state`, 3 for `zip`. */
  @Prop() fieldColumns: AddressColumns = {};

  @State() shownErrors: AddressErrors = {};
  @State() summary: SummaryError[] = [];
  /** When the form is submitted and the address has problems. The submit is stopped. Detail: `{ errors }`, the messages by field name. */
  @Event({ eventName: 'cf-address-invalid', bubbles: true, composed: true, cancelable: false }) cfAddressInvalid!: EventEmitter<{
    errors: AddressErrors;
  }>;

  private scope: Node | null = null;
  private focusWanted = false;

  // The values with the default state filled in, so a page may set only the fields it knows.
  private current(): AddressValues {
    return { state: DEFAULT_STATE, ...this.values };
  }

  // The values the form submits.
  private formData(): FormData {
    const data = new FormData();
    const current = this.current();
    for (const field of FIELDS) {
      data.append(this.name ? `${this.name}-${field.name}` : field.name, String(current[field.name] ?? '').trim());
    }
    return data;
  }

  connectedCallback(): void {
    // The capture listener sits on the tree that holds the form, so it runs before any listener on the form itself.
    this.scope = this.host.getRootNode();
    this.scope.addEventListener('submit', this.handleSubmit, true);
  }

  disconnectedCallback(): void {
    this.scope?.removeEventListener('submit', this.handleSubmit, true);
  }

  componentWillLoad(): void {
    this.show({ ...this.errors });
  }

  @Watch('errors')
  errorsChanged(): void {
    this.show({ ...this.errors });
  }

  componentDidRender(): void {
    this.internals.setFormValue(this.formData());
    if (this.focusWanted && this.summary.length > 0) {
      this.focusWanted = false;
      focusSummary(this.host);
    }
  }

  formResetCallback(): void {
    this.values = {};
    this.show({});
  }

  formStateRestoreCallback(state: FormValue): void {
    const saved = savedEntries(state);
    if (saved?.length === FIELDS.length) {
      this.values = Object.fromEntries(FIELDS.map((field, index) => [field.name, saved[index]]));
    }
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  // A `form` of the library around the address checks it and lists its problems with those of the other fields.
  private get isInForm(): boolean {
    return this.host.closest('cf-form') !== null;
  }

  private readonly pick = ({ href }: SummaryError): void => {
    const field = this.host.shadowRoot?.querySelector<HTMLElement>(href);
    if (field) {
      goToField(field);
    }
  };

  // Shows these messages at the fields and lists them in the summary. A new list takes focus.
  private show(errors: AddressErrors): void {
    this.shownErrors = errors;
    const listed = FIELDS.filter((field) => errors[field.name]).map((field) => ({ href: `#f-${field.name}`, message: errors[field.name] ?? '' }));
    this.summary = this.isInForm ? [] : listed;
    this.focusWanted = this.summary.length > 0;
  }

  // Checks the five fields. With `optional-address`, an address that the user has not started has no errors. Returns
  // true when the address is fine.
  // The error message for the value of a field, in the language of the page, or an empty string.
  private problem(field: AddressField, value: string): string {
    const key = field.check(value);
    return key ? textOf(this.host, key, { example: EXAMPLE_ZIP }) : '';
  }

  private check(): boolean {
    const errors: AddressErrors = {};
    const current = this.current();
    const started = FIELDS.some((field) => field.name !== 'state' && String(current[field.name] ?? '').trim());
    if (started || !this.optionalAddress) {
      for (const field of FIELDS) {
        const message = this.problem(field, String(current[field.name] ?? ''));
        if (message) {
          errors[field.name] = message;
        }
      }
    }
    this.show(errors);
    return Object.keys(errors).length === 0;
  }

  /** Checks the five fields and shows the problems. Resolves to true when the address is fine. */
  @Method()
  async validate(): Promise<boolean> {
    return this.check();
  }

  /** Checks the five fields, shows the problems at the fields, and gives them as texts. It moves no focus. A `form` asks this before it is sent. */
  @Method()
  async showProblems(): Promise<string[]> {
    this.check();
    return FIELDS.map(({ name }) => this.shownErrors[name] ?? '').filter(Boolean);
  }

  private readonly handleSubmit = (event: Event): void => {
    const form = this.internals.form;
    if (!form || event.target !== form || this.isInForm || this.check()) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    this.cfAddressInvalid.emit({ errors: { ...this.shownErrors } });
  };

  // A field that shows an error is checked again as the user types. The summary clears when every error is fixed, and
  // keeps its list until then, so focus is not taken from the field.
  private readonly handleField = (event: Event): void => {
    const [name, text] = [fieldText(event, 'name'), fieldText(event)];
    const field = FIELDS.find((candidate) => candidate.name === name);
    if (field) {
      this.values = { ...this.current(), [field.name]: text };
      if (!this.shownErrors[field.name]) {
        return;
      }
      this.shownErrors = { ...this.shownErrors, [field.name]: this.problem(field, text) };
      if (!FIELDS.some((candidate) => this.shownErrors[candidate.name])) {
        this.summary = [];
      }
    }
  };

  // The change event of a field stays inside the shadow root, so the element fires its own.
  private readonly handleChange = (event: Event): void => {
    this.handleField(event);
    this.host.dispatchEvent(new globalThis.Event('change', { bubbles: true }));
  };

  private renderField(field: AddressField) {
    const value = this.current()[field.name] ?? '';
    const error = this.shownErrors[field.name] ?? '';
    const classes = error && lineStarts(this.columns, this.fieldColumns).has(field.name) ? 'cf-address-entry__field--error' : '';
    const style = { '--_span': String(this.fieldColumns[field.name] ?? FIELD_COLUMNS[field.name]) };
    return field.control === 'select' ? (
      <cf-select
        part={field.name}
        style={style}
        class={classes}
        id={`f-${field.name}`}
        name={field.name}
        label={textOf(this.host, field.label)}
        error={error}
        autocomplete={field.autocomplete}
        options={STATES}
        value={value}
        disabled={this.disabled}
      ></cf-select>
    ) : (
      <cf-text-input
        part={field.name}
        style={style}
        class={classes}
        id={`f-${field.name}`}
        name={field.name}
        label={textOf(this.host, field.label)}
        error={error}
        optional={Boolean(field.optional)}
        autocomplete={field.autocomplete}
        inputmode={field.inputmode ?? ''}
        width={field.width ?? ''}
        value={value}
        disabled={this.disabled}
      ></cf-text-input>
    );
  }

  render() {
    return (
      <div part="base" class="cf-address-entry">
        <ErrorSummary heading={textOf(this.host, 'problem')} errors={this.summary} onPick={this.pick} />
        <fieldset part="group" class="cf-form-field" disabled={this.disabled} onInput={this.handleField} onChange={this.handleChange}>
          <legend part="legend" class="cf-form-field__label cf-address-entry__legend">
            {this.legend ?? textOf(this.host, 'mailingAddress')}
            {this.optionalAddress ? [' ', <span class="cf-form-field__optional">{textOf(this.host, 'optionalMark')}</span>] : null}
          </legend>
          <div class="cf-form-layout" style={{ '--_columns': String(this.columns) }}>
            {FIELDS.map((field) => this.renderField(field))}
          </div>
        </fieldset>
      </div>
    );
  }
}
