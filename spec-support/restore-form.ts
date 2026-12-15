// Gives an element back a saved form state, the way a browser does when it restores a form after the back button or a reload.
import { rendered } from './mount.ts';
import { internalsOf } from './setup.ts';

/** Restores into `host` the state that `saved` stored with `setFormValue`, or `state` itself when it is not an element. */
export async function restoreForm(host: HTMLElement, saved: unknown): Promise<void> {
  const state = saved instanceof HTMLElement ? internalsOf(saved).state : saved;
  Reflect.apply(Reflect.get(host, 'formStateRestoreCallback') as (state: unknown, mode: string) => void, host, [state, 'restore']);
  await rendered();
}
