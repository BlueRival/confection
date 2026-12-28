// A form layout places the fields of a form in columns. The styles do all of it: no script measures anything, so the first drawing is the right one.
import { Component, Prop, h } from '@stencil/core';

/** The most columns a form can have. */
const MOST = 12;

/**
 * A form layout places the fields of a form in columns. `columns` says how many the form has, and `data-columns` on a field says how many of them the
 * field takes: 1 when it says nothing. With less room, a field that no longer fits starts the next line, and the fields of a line share its width.
 *
 * The order never changes. A field that does not fit in the rest of a line leaves the rest empty, and no later field moves up into it, so the eye and
 * the Tab key go the same way.
 *
 * @slot - The fields. Each is one element between the tags, with `data-columns` from 2 to 12 when it takes more than one column.
 * @part base - The box around the fields.
 */
@Component({ tag: 'cf-form-layout', styleUrls: ['../../../shared/shadow-base.css', 'form-layout.css', 'form-layout.host.css'], shadow: true })
export class CfFormLayout {
  /** The number of columns, from 1 to 12. */
  @Prop({ reflect: true }) columns = 2;
  /** The width of the form, as a CSS length, under which fields start to move down. */
  @Prop() wrapBelow = '35rem';

  render() {
    const columns = Math.min(MOST, Math.max(1, Math.trunc(this.columns) || 1));
    return (
      <div part="base" class="cf-form-layout" style={{ '--_columns': String(columns), '--_wrap-below': this.wrapBelow }}>
        <slot></slot>
      </div>
    );
  }
}
