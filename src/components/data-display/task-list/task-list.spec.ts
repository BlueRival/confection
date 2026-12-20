import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './task-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './task-list.samples.ts';

describe('task-list', () => {
  it('renders cf-task-list with its defaults', async () => {
    const host = await mount('<cf-task-list></cf-task-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  const SECTIONS = [
    {
      heading: 'One',
      tasks: [
        { id: 'a', name: 'Task A', status: 'Completed' },
        { id: 'b', name: 'Task B', status: 'Not started', needs: ['a', 'c'], needsText: 'Do A and C first.' },
      ],
    },
    { heading: 'Two', tasks: [{ id: 'c', name: 'Task C', status: 'In progress' }] },
  ];

  it('states the counts, and opens a task by its link with its id', async () => {
    const host = await mountElement('cf-task-list', { sections: SECTIONS });
    const opens = heard(host, 'cf-task-open');
    expect(textsOf(host, '[part="progress"]')).toEqual(['You have completed 1 of 3 tasks.']);
    const event = await click(inside(host, 'a[data-task="c"]'));
    expect([opens, event.defaultPrevented]).toEqual([[{ id: 'c' }], true]);
  });

  it('shows a task that waits on others as Cannot start yet with its text and no link, until they are completed', async () => {
    const host = await mountElement<HTMLElement & { sections: SettingValue }>('cf-task-list', { sections: SECTIONS });
    expect(allInside(host, 'a[data-task="b"]')).toHaveLength(0);
    expect(textsOf(host, '[part="hint"]')[1]).toBe('Do A and C first.');
    expect(textsOf(host, '[part="status"]')[1]).toBe('Cannot start yet');
    host.sections = [
      {
        heading: 'One',
        tasks: [
          { id: 'a', name: 'Task A', status: 'Completed' },
          { id: 'b', name: 'Task B', status: 'Not started', needs: ['a'] },
        ],
      },
    ];
    await rendered();
    expect(allInside(host, 'a[data-task="b"]')).toHaveLength(1);
  });

  it('states what remains before submit, enables submit when all are complete, and moves focus to a task', async () => {
    const host = await mountElement<HTMLElement & { sections: SettingValue; focusTask(id: string): Promise<void> }>('cf-task-list', {
      sections: SECTIONS,
      submitLabel: 'Send',
    });
    const submits = heard(host, 'cf-task-submit');
    expect(textsOf(host, '[part="submit-text"]')).toEqual(['Complete all 3 tasks to submit. 2 remain.']);
    expect(inside(host, 'cf-button').hasAttribute('disabled')).toBe(true);
    await host.focusTask('c');
    expect(host.shadowRoot?.activeElement).toBe(inside(host, 'a[data-task="c"]'));
    host.sections = [
      {
        heading: 'One',
        tasks: [
          { id: 'a', name: 'A', status: 'Completed' },
          { id: 'b', name: 'B', status: 'Not started' },
        ],
      },
    ];
    await rendered();
    expect(textsOf(host, '[part="submit-text"]')).toEqual(['Complete all 2 tasks to submit. 1 remains.']);
    host.sections = [{ heading: 'One', tasks: [{ id: 'a', name: 'A', status: 'Not started' }] }];
    await rendered();
    expect(textsOf(host, '[part="submit-text"]')).toEqual(['Complete the task to submit.']);
    host.sections = [{ heading: 'One', tasks: [{ id: 'a', name: 'A', status: 'Completed' }] }];
    await rendered();
    expect(textsOf(host, '[part="submit-text"]')).toEqual(['The task is complete.']);
    expect(textsOf(host, '[part="progress"]')).toEqual(['You have completed 1 of 1 task.']);
    expect(inside(host, 'cf-button').hasAttribute('disabled')).toBe(false);
    await click(inside(host, 'cf-button'));
    expect(submits).toHaveLength(1);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['submitHeading'],
  classes: ['cf-task-list__page', 'cf-task-list__task-page'],
});
