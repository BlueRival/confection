// The page of documentation of a component: what it is, a sample with its controls, and then its guidance and the other samples. A page of the stories
// that an application has itself stays as Storybook makes it.
import { Controls, Description, DocsPage, Markdown, Primary, Stories, Title, useOf } from '@storybook/addon-docs/blocks';
import { createElement } from 'react';

/** What the file of a component says for its page. */
interface PageParameters {
  readonly confection?: { readonly guidance?: string };
}

/** The page of the open component. */
export function ComponentPage() {
  const { confection }: PageParameters = useOf('meta', ['meta']).preparedMeta.parameters;
  if (confection === undefined) {
    return createElement(DocsPage);
  }
  return createElement(
    'div',
    null,
    createElement(Title),
    createElement(Description),
    createElement(Primary),
    createElement(Controls),
    createElement(Markdown, null, confection.guidance ?? ''),
    createElement(Stories, { title: 'More samples', includePrimary: false }),
  );
}
