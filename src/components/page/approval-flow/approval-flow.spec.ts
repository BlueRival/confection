import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import './approval-flow.tsx';
import './approval-stage.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './approval-flow.samples.ts';

describe('approval-flow', () => {
  it('renders cf-approval-flow with its defaults', async () => {
    const host = await mount('<cf-approval-flow></cf-approval-flow>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const STAGES = ['Request', 'Review', 'Decision', 'Notification']
  .map((name) => `<cf-approval-stage name="${name}" detail="${name} detail"></cf-approval-stage>`)
  .join('');

const flow = (settings: Record<string, SettingValue> = {}): Promise<HTMLElement> =>
  mountElement('cf-approval-flow', { number: 'REQ-1', ...settings }, STAGES);
const actionButton = (host: HTMLElement, label: string): HTMLElement => {
  const found = allInside(host, '[part="action"]').find((button) => button.textContent?.trim() === label);
  if (!found) {
    throw new Error(`no action ${label}`);
  }
  return found;
};
const markers = (host: HTMLElement): string[] =>
  allInside(host, '[part="stage"]').map((stage) => [...stage.classList].find((name) => name.includes('--'))?.split('--')[1] ?? '');

describe('approval-flow behavior', () => {
  it('submits a draft: tells the page the action, then the new state, and shows the status, the stages, the actions, and the announcement', async () => {
    const host = await flow();
    const order: string[] = [];
    host.addEventListener('cf-action', () => order.push('action'));
    host.addEventListener('cf-state-change', () => order.push('state'));
    const changes = heard(host, 'cf-state-change');
    expect(textsOf(host, '[part="status-pill"]')).toEqual(['Draft']);
    expect(markers(host)).toEqual(['current', 'upcoming', 'upcoming', 'upcoming']);
    await click(actionButton(host, 'Submit for approval'));
    expect(order).toEqual(['action', 'state']);
    expect(changes).toEqual([{ state: 'Submitted', previous: 'Draft', action: 'submit' }]);
    expect(host.getAttribute('state')).toBe('Submitted');
    expect(textsOf(host, '[part="status-pill"]')).toEqual(['Submitted']);
    expect(markers(host)).toEqual(['done', 'current', 'upcoming', 'upcoming']);
    expect(textsOf(host, '[part="status"]')).toEqual(['Request status: Submitted.']);
    expect(textsOf(host, '[part="action"]')).toEqual(['Withdraw request']);
  });

  it('tells the page about delete without changing the state, and restarts a rejected request as a draft', async () => {
    const host = await flow();
    const actions = heard(host, 'cf-action');
    const changes = heard(host, 'cf-state-change');
    await click(actionButton(host, 'Delete draft'));
    expect([actions, changes, host.getAttribute('state')]).toEqual([[{ action: 'delete' }], [], 'Draft']);
    const rejected = await flow({ state: 'Rejected' });
    const restarted = heard(rejected, 'cf-state-change');
    await click(actionButton(rejected, 'Start a new request'));
    expect(restarted).toEqual([{ state: 'Draft', previous: 'Rejected', action: 'restart' }]);
  });

  it('resubmits a returned request', async () => {
    const host = await flow({ state: 'Returned' });
    expect(markers(host)).toEqual(['done', 'done', 'returned', 'done']);
    const changes = heard(host, 'cf-state-change');
    await click(actionButton(host, 'Edit and resubmit'));
    expect(changes).toEqual([{ state: 'Submitted', previous: 'Returned', action: 'resubmit' }]);
  });

  it('asks before it withdraws, and returns to Draft only when the person confirms', async () => {
    const host = await flow({ state: 'In review' });
    const changes = heard(host, 'cf-state-change');
    const actions = heard(host, 'cf-action');
    for (const confirm of [false, true]) {
      await click(actionButton(host, 'Withdraw request'));
      const dialog = document.body.querySelector('cf-confirmation-dialog');
      expect(dialog).not.toBeNull();
      expect(Reflect.get(present(dialog), 'heading')).toBe('Withdraw this request?');
      expect(Reflect.get(present(dialog), 'message')).toContain('REQ-1');
      if (confirm) {
        await send(present(dialog), new CustomEvent('cf-confirm'));
      }
      await send(present(dialog), new CustomEvent('cf-close'));
      expect(changes.length).toBe(confirm ? 1 : 0);
      expect(document.body.querySelector('cf-confirmation-dialog')).toBeNull();
    }
    expect(actions).toEqual([{ action: 'withdraw' }, { action: 'withdraw' }]);
    expect(changes).toEqual([{ state: 'Draft', previous: 'In review', action: 'withdraw' }]);
    expect(host.getAttribute('state')).toBe('Draft');
  });

  it('shows the next step with who and when, marks a rejected one as closed, and shows no panel without either', async () => {
    const none = await flow();
    expect(allInside(none, '[part="next"]')).toEqual([]);
    const host = await flow({ nextWho: 'Marcus Bell', nextWhen: 'November 3' });
    expect([textsOf(host, '[part="next-who"]'), textsOf(host, '[part="next-when"]')]).toEqual([['Marcus Bell'], ['November 3']]);
    expect(inside(host, '[part="next"]').classList.contains('cf-approval-flow__next--closed')).toBe(false);
    const rejected = await flow({ state: 'Rejected', nextWho: 'Nobody' });
    expect(inside(rejected, '[part="next"]').classList.contains('cf-approval-flow__next--closed')).toBe(true);
    expect(allInside(rejected, '[part="next-when"]')).toEqual([]);
  });

  it('lists the events under a heading at the given level, and shows no activity without events', async () => {
    const events = [
      { date: 'Nov 2', text: 'Returned' },
      { date: 'Oct 30', text: 'Submitted' },
    ];
    const host = await flow({ events, headingLevel: 3, activityHeading: 'History' });
    expect(inside(host, '[part="activity-title"]').localName).toBe('h3');
    expect(textsOf(host, '[part="activity-title"]')).toEqual(['History']);
    expect([textsOf(host, '.cf-approval-flow__event-date'), textsOf(host, '.cf-approval-flow__event-text')]).toEqual([
      ['Nov 2', 'Oct 30'],
      ['Returned', 'Submitted'],
    ]);
    expect(allInside(await flow(), '[part="activity"]')).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
