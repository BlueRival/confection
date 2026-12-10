/** One task of a task list. */
export interface TaskItem {
  readonly id: string;
  readonly name: string;
  readonly hint?: string;
  /** Not started, In progress, or Completed. */
  readonly status: string;
  /** The ids of the tasks that must be completed first. */
  readonly needs?: readonly string[];
  /** The hint to show while the tasks it needs are not completed. */
  readonly needsText?: string;
}

/** One numbered section of a task list. */
export interface TaskSection {
  readonly heading: string;
  readonly tasks?: readonly TaskItem[];
}
