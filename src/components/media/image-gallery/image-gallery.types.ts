/** One picture of the gallery. */
export interface GalleryPicture {
  src: string;
  /** What the picture shows, in words, for a person who cannot see it. It is also the name of the button that opens the picture. */
  alt: string;
  /** The line under the picture. */
  caption?: string;
  /** A smaller file of the same picture, for the list. Without it the list uses `src`. */
  thumbnail?: string;
}
