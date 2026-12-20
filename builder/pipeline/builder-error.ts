// The error of a builder that fails, such as a script that exits with a status or a report that cannot be read. The command
// prints its message as it is, with no prefix: the message is for the person who runs the build.
export class BuilderError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'BuilderError';
  }
}

/** The message of anything that was thrown: the message of an Error, and the text of any other value. */
export const messageOf = <Thrown>(thrown: Thrown): string => (thrown instanceof Error ? thrown.message : String(thrown));
