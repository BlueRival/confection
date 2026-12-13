// One check in the evidence list of a review decision.
export interface ReviewCheck {
  name: string;
  detail?: string;
  /** The result as a word. Passed, Attached, Needs attention, Failed, and Missing have a color; any other word is neutral. */
  result: string;
  link?: string;
  href?: string;
}
