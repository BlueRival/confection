// The page of documentation of a component: what it is, a sample with its controls, and then its guidance and the other samples. A page of the stories
// that an application has itself stays as Storybook makes it.
import { Controls, Description, DocsContext, DocsPage, Markdown, Primary, Stories, Title, useOf } from '@storybook/addon-docs/blocks';
import { createElement, useContext, useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import { NAVIGATE_URL } from 'storybook/internal/core-events';
import { watchWindows } from './window-edges.ts';

/** What the file of a component says for its page. */
interface PageParameters {
  readonly confection?: { readonly guidance?: string; readonly title?: string };
}

/** The page of the browser that a plain click leads to, or nothing for any other click. A click with a key held down opens a new tab, as everywhere. */
function pageOfClick(event: MouseEvent): string | undefined {
  const isPlain = event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
  const link = event.target instanceof Element ? event.target.closest('a[href^="?path="]') : null;
  return isPlain && !event.defaultPrevented ? (link?.getAttribute('href') ?? undefined) : undefined;
}

/** The page of the open component. */
export function ComponentPage() {
  const { confection }: PageParameters = useOf('meta', ['meta']).preparedMeta.parameters;
  const { channel } = useContext(DocsContext);
  const page = useRef<HTMLDivElement>(null);
  useEffect(() => (page.current === null ? undefined : watchWindows(page.current)), []);
  // Storybook follows the links of the guidance itself. It leaves those in the table of the settings to the frame, which would lose the menu.
  const follow = (event: MouseEvent): void => {
    const target = pageOfClick(event);
    if (target !== undefined) {
      event.preventDefault();
      channel.emit(NAVIGATE_URL, target);
    }
  };
  if (confection === undefined) {
    return createElement(DocsPage);
  }
  return createElement(
    'div',
    { onClick: follow, ref: page },
    // The name of the page carries the tags for the search; the heading is the title alone.
    createElement(Title, null, confection.title),
    createElement(Description),
    createElement(Primary),
    createElement(Controls),
    createElement(Markdown, null, confection.guidance ?? ''),
    createElement(Stories, { title: 'More samples', includePrimary: false }),
  );
}
