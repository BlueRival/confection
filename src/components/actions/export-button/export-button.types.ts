/** One file format of an export button: its name, such as `csv`, or an entry with its own `label`. */
export type ExportFormat = string | { value: string; label?: string };
