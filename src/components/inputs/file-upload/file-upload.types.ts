/** One chosen file with the id the list keeps it under and the error that keeps it from submitting, or an empty text. */
export interface FileEntry {
  id: number;
  file: File;
  error: string;
}
