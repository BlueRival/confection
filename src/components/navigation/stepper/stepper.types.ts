// One step of a stepper. A step with an href is a link when it is completed or has errors.
export interface StepperStep {
  readonly label: string;
  readonly href: string;
}
