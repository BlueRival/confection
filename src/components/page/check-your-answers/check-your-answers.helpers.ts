// Whether the control that sent the event is checked.
export const targetChecked = (event: Event): boolean => event.target !== null && Reflect.get(event.target, 'checked') === true;
