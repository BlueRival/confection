/** One task of a task list. */
export interface TaskItem {
  readonly id: string;
  readonly name: string;
  readonly hint?: string;
  readonly status: 'Not started' | 'In progress' | 'Completed';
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
