// One result of a cf-search-results-page. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One result of a `cf-search-results-page`. It draws nothing itself: the page draws it as a list item, with its type
 * as a tag, its title as a link, its path, and its snippet. The page marks the words of its query in the title and the
 * snippet.
 */
@Component({
  tag: 'cf-search-result',
  shadow: false,
})
export class CfSearchResult {
  @Element() host!: HTMLElement;

  /** The type of the result, shown before the title. */
  @Prop() type = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The address the link opens. */
  @Prop() href = '';
  /** The path of the result, shown under the title. */
  @Prop() path = '';
  /** An excerpt of the result, with the words of the search marked. */
  @Prop() snippet = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
