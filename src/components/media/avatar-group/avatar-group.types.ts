/** One person of the group. */
export interface GroupPerson {
  /** The name of the person. A screen reader reads it, and the initials come from it. */
  name: string;
  /** The address of a photo of the person. */
  src?: string;
  /** The name of a palette color, such as blue-20. */
  color?: string;
}
