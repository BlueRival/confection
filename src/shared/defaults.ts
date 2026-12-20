// A setting that is not given takes its default. A developer who binds data that has not loaded yet sets a list to `undefined` (or
// `null`), and the component must show its empty state, not fail. A component declares the defaults of its list and object settings
// in one constant and calls applyDefaults in its constructor and at the start of componentWillRender. A setting that is changed in
// componentWillRender is part of the same update, so the component never draws with the missing value. In componentWillRender the
// call comes first, before any code that reads settings.

// Gives each setting named in `defaults` its default when its value on `element` is `null` or `undefined`. A list or object default
// is copied for each element, so two elements never share one, and the defaults themselves are never changed. The copy is the one
// the platform makes (structuredClone), so this code has no loop over nested values.
export function applyDefaults<T extends object>(element: T, defaults: Readonly<Partial<T>>): void {
  for (const name of Object.keys(defaults)) {
    if (Reflect.get(element, name) !== null && Reflect.get(element, name) !== undefined) {
      continue;
    }
    const value: Partial<T>[keyof T] = Reflect.get(defaults, name);
    Reflect.set(element, name, typeof value === 'object' && value !== null ? structuredClone(value) : value);
  }
}
