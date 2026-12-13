// One problem that the error summary of a step lists: the address of its field and the message.
export interface StepError {
  href: string;
  message: string;
}

/** The page that a multi-step form shows. */
export type FormView = 'step' | 'review' | 'saved' | 'done';
