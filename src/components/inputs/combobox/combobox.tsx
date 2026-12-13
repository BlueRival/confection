// An editable combobox with a list of suggestions. It renders the form field, the text input, and the combobox inside its shadow root.
import { AttachInternals, Component, Element } from '@stencil/core';
import { BxComboboxBase } from '../../../shared/combobox/combobox-base';

/**
 * An editable combobox with a list of suggestions. The user types, the list narrows to the matching options, and the
 * user chooses one. The control submits the value of the chosen option. Follows the Editable Combobox With List
 * Autocomplete pattern of the WAI-ARIA Authoring Practices.
 *
 * `options` is a list of `{ value, label, hint, group, disabled }`. `filter` is an optional function that takes the
 * typed text and returns the options, or a Promise of them, for a list that lives on a server. While the Promise is
 * pending the list shows a loading message. When the function throws or the Promise rejects, the popup shows
 * `filter-error-text` and no list, the status region announces it, the element fires `bx-filter-error`, and the error is
 * written to the console. The next key tries again. A value that is not in `options` shows `value-label` until the user chooses another.
 *
 * @fires input - When the chosen option changes.
 * @fires change - When the user chooses an option, or clears the field.
 * @fires bx-filter-error - When the `filter` function fails. `detail.text` is the failure message and `detail.error` is the error.
 * @part field - The form field around the label, hint, error, and input.
 * @part control - The box that holds the input and the button.
 * @part input - The native text input.
 * @part toggle - The button that shows the whole list.
 * @part popup - The popup that holds the list and its message.
 * @part listbox - The list of options.
 * @part group - The heading of a group of options.
 * @part option - One option.
 * @part message - The loading, no-results, and failure message.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-combobox',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css', '../text-input/text-input.css', 'combobox.css',
    '../../../shared/floating-label.css', 'combobox.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class BxCombobox extends BxComboboxBase {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;
}
