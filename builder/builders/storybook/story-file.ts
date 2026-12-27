// What every file of stories of the browser is made of.

/** A file of the browser: its path in the folder of the stories, and its text. */
export interface StoryFile {
  readonly path: string;
  readonly text: string;
}

/** Data as the text of a module. */
export const literal = (data: object): string => JSON.stringify(data, null, 2);
