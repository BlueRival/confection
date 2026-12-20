// The heading element for a component that draws a title. A component with a title takes a `heading-level` attribute
// (1 to 6) and draws a real h1 to h6, so the page outline stays right wherever the component is placed.
// Use it in JSX: `const Heading = headingTag(this.headingLevel);` then `<Heading class="...">`.

export type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

const TAGS: readonly HeadingTag[] = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

export const headingTag = (level: number | string | null | undefined, fallback = 3): HeadingTag =>
  TAGS[Math.min(6, Math.max(1, Math.round(Number(level)) || fallback)) - 1] ?? 'h3';
