// How a spec file puts a sample of an element on the page.
import { mount, rendered } from './mount.ts';
import type { Sample, SettingValue } from './sample.ts';

/** Puts the sample on the page with its settings, changed as given, and with the settings of the components inside it, and waits until it has rendered them. */
export async function mountSample(sample: Sample, changes: Readonly<Record<string, SettingValue>> = {}): Promise<HTMLElement> {
  const html = sample.tag === undefined ? `<div>${sample.html}</div>` : `<${sample.tag}>${sample.html}</${sample.tag}>`;
  const host = await mount(html, (holder) => {
    const top = holder.firstElementChild;
    for (const [name, value] of Object.entries({ ...sample.settings, ...changes })) {
      if (top !== null) {
        Reflect.set(top, name, value);
      }
    }
    for (const [inner, settings] of Object.entries(sample.inner ?? {})) {
      const component = holder.querySelector(`[data-inner="${inner}"]`);
      for (const [name, value] of Object.entries(settings)) {
        if (component !== null) {
          Reflect.set(component, name, value);
        }
      }
    }
  });
  await rendered();
  return host;
}

/** Puts one element of the page with these settings, and this HTML in it, and waits until it has rendered. */
export const mountElement = <Host extends HTMLElement = HTMLElement>(
  tag: string,
  settings: Readonly<Record<string, SettingValue>> = {},
  html = '',
): Promise<Host> => mountSample({ name: tag, tag, html }, settings) as Promise<Host>;
