// A native control keeps what the user typed, whatever the last drawing said. When a value goes from A to B and back to A
// between two drawings (the user types, and the form is reset at once), the drawing sees no change and leaves the typed
// text in the control. These set the control itself on every drawing: `<input value={v} ref={liveValue(v)} />`.
type ValueControl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export const liveValue =
  (value: string) =>
  (control?: ValueControl): void => {
    if (control && control.value !== value) {
      control.value = value;
    }
  };

export const liveChecked =
  (checked: boolean) =>
  (control?: HTMLInputElement): void => {
    if (control && control.checked !== checked) {
      control.checked = checked;
    }
  };
