// Stencil sends an event straight from the element of a component. This edit of its runtime sends it through `deliver` (src/shared/event-delivery.ts), which
// gives each event its source and ends its way. The edit is in the runtime, so it holds for every event that a component declares, in the library and in
// the components that an application adds to it.
import fs from 'node:fs';
import { transformSync } from 'esbuild';
import { replaceOnce } from './runtime-edit.ts';

const SOURCE = 'src/shared/event-delivery.ts';

const CREATE = 'var createEvent = (ref, name, flags) => {';
const CREATE_HEAD = `${CREATE}\n  const elm = getElement(ref);`;
const SENDS = 'return emitEvent(elm, name, {';
const SENT = '        detail\n      });\n    }\n  };\n};';

// The module as one expression, so its names cannot meet those of the runtime.
function deliverer(): string {
  const { code } = transformSync(fs.readFileSync(SOURCE, 'utf8'), { loader: 'ts', format: 'iife', globalName: 'eventDelivery' });
  return code;
}

/** The runtime of Stencil, with the way that the events of the library travel. */
export function deliverEvents(runtime: string): string {
  const called = replaceOnce(runtime, SENDS, 'const event = plt.ce(name, {');
  const delivered = replaceOnce(
    called,
    SENT,
    '        detail\n      });\n      eventDelivery.deliver(elm, event);\n      return event;\n    }\n  };\n};',
  );
  const declared = replaceOnce(delivered, CREATE_HEAD, `${CREATE_HEAD}\n  eventDelivery.declares(elm, name);`);
  return replaceOnce(declared, CREATE, `${deliverer()}\n${CREATE}`);
}
