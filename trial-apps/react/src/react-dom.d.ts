// The part of react-dom that this app calls. Its types are a package of their own, which this app does without.
declare module 'react-dom/client' {
  import type { ReactNode } from 'react';
  export function createRoot(container: Element): { render(children: ReactNode): void };
}
