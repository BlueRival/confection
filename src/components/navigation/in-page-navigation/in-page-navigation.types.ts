// One entry of the in-page navigation. `id` is the id of the section heading. `level` is 2 (default) or 3.
export interface InPageItem {
  readonly id: string;
  readonly label: string;
  readonly level?: number;
}
