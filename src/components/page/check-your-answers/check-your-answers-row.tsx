// One question and its answer of a cf-check-your-answers-section. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One question and its answer in a `cf-check-your-answers-section`. It draws nothing itself: the section draws it. The
 * `label` is the question in 1 to 4 words, the `value` is the answer in the words the reader chose, and the `name` names
 * the field that holds the answer, so the page can open it. An empty `value` shows "Not provided" and an Add link.
 */
@Component({
  tag: 'cf-check-your-answers-row',
  shadow: false,
})
export class CfCheckYourAnswersRow {
  @Element() host!: HTMLElement;

  /** The question, in 1 to 4 words. */
  @Prop() label = '';
  /** The answer, in the reader's words. An empty answer shows "Not provided". */
  @Prop() value = '';
  /** The name of the field that holds the answer. */
  @Prop() name = '';
  /** The address the link of the row opens. */
  @Prop() changeHref = '';
  /** The text of the link that changes the answer. */
  @Prop() changeLabel = '';
  /** The text of the link shown when the answer is empty. */
  @Prop() addLabel = '';
  /** The text shown when there is nothing to show. */
  @Prop() emptyText = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
