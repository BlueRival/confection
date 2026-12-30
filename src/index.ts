// The functions of the library that an application calls without a reference to an element.
export { announce } from './shared/live-region-announcer/live-region-announcer.helpers';
export type { Politeness } from './shared/live-region-announcer/live-region-announcer.types';
export { showToast } from './components/feedback/toast/toast.helpers';
export type * from './components/feedback/toast/toast.types';
export { defineCallout } from './components/callouts/callout/callout.helpers';
export type * from './components/callouts/callout/callout.types';
export { confirmDialog } from './shared/confirmation-dialog/confirmation-dialog.helpers';
export type * from './shared/confirmation-dialog/confirmation-dialog.types';
// What a page needs to draw the cells of a table itself: the function that makes markup, and the types of a column.
export { h } from '@stencil/core';
export type * from './shared/data-table/data-table.types';
// The texts of the components in the language of the page: add a language, add texts to one or change them, and read a text by its key.
export { defineLanguage } from './shared/language/define-language';
export { languageOf, textOf } from './shared/language/language';
// How dates, times and numbers are written at the place of an element.
export { formatsOf } from './shared/language/language';
export type { Formats } from './shared/language/reader';
export type { Text, Texts, TextValues } from './shared/language/language';
export type { TextKey } from './shared/language/english';
export { arabic, chinese, hindi, spanish } from './shared/language/languages';
// The theme of the page: set it and keep the choice, and read the choice.
export { readTheme, setTheme } from './shared/theme';
export type { ThemeChoice } from './shared/theme';
