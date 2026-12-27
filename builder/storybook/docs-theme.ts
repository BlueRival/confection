// The theme of the pages of documentation: their text, tables and code follow the switch between light and dark, as the samples on them do. A theme that
// an application sets itself, as the parameter docs.theme, stays.
import { DocsContainer } from '@storybook/addon-docs/blocks';
import type { DocsContainerProps } from '@storybook/addon-docs/blocks';
import { createElement, useEffect, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { themeOf } from './brand-look.ts';
import type { BrandLooks } from './brand-look.ts';

/** What Storybook sends when it starts, and each time a person uses the switch. */
interface Sent {
  readonly globals: { readonly theme?: string };
}

interface PageProps extends PropsWithChildren<DocsContainerProps> {
  readonly looks: BrandLooks;
}

function ThemedPage({ looks, context, theme, children }: PageProps) {
  const { channel } = context;
  const [chosen, choose] = useState(() => {
    const [sent]: readonly (Sent | undefined)[] = channel.last(GLOBALS_UPDATED) ?? channel.last(SET_GLOBALS) ?? [];
    return sent?.globals.theme;
  });
  useEffect(() => {
    const follow = ({ globals }: Sent): void => choose(globals.theme);
    channel.on(GLOBALS_UPDATED, follow);
    return () => channel.off(GLOBALS_UPDATED, follow);
  }, [channel]);
  return createElement(DocsContainer, { context, theme: theme ?? themeOf(looks, chosen) }, children);
}

/** The frame of every page of documentation, with the look of the library. */
export const pageWith = (looks: BrandLooks) =>
  function LibraryPage(props: PropsWithChildren<DocsContainerProps>) {
    return createElement(ThemedPage, { ...props, looks });
  };
