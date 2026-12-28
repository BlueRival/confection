// One signer of a cf-signature-block. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One signer of a `cf-signature-block`. It draws nothing itself: the block draws it.
 *
 * @slot - A picture of the signature, for a block that is signed by hand. Give the picture the text "Signature of" and the name.
 */
@Component({ tag: 'cf-signature-block-signer', shadow: false })
export class CfSignatureBlockSigner {
  @Element() host!: HTMLElement;

  /** The name of the person. */
  @Prop({ reflect: true }) name = '';
  /** The job of the person, such as "Chief Technology Officer". */
  @Prop({ reflect: true }) jobTitle = '';
  /** The company, the department or the team. */
  @Prop({ reflect: true }) organization = '';
  /** The day of the signature, as in "2026-10-30", or the day and the time, as in "2026-10-30T14:05". Without it, a typed or online signature is still open. */
  @Prop({ reflect: true }) date = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
