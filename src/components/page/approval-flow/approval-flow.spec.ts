import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './approval-flow.tsx';
import './approval-stage.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './approval-flow.samples.ts';

describe('approval-flow', () => {
  it('renders bx-approval-flow with its defaults', async () => {
    const host = await mount('<bx-approval-flow></bx-approval-flow>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: [
    'action', 'actions', 'flow', 'header', 'marker', 'next', 'next-when', 'next-who', 'number', 'stage', 'stage-detail', 'stage-name', 'status-pill',
    'tracker',
  ],
  classes: [
    'bx-approval-flow', 'bx-approval-flow__actions', 'bx-approval-flow__header', 'bx-approval-flow__marker', 'bx-approval-flow__marker-icon',
    'bx-approval-flow__next', 'bx-approval-flow__next--closed', 'bx-approval-flow__next-body', 'bx-approval-flow__next-icon',
    'bx-approval-flow__next-label', 'bx-approval-flow__next-when', 'bx-approval-flow__next-who', 'bx-approval-flow__number',
    'bx-approval-flow__stage', 'bx-approval-flow__stage--current', 'bx-approval-flow__stage--done', 'bx-approval-flow__stage--rejected',
    'bx-approval-flow__stage--returned', 'bx-approval-flow__stage--upcoming', 'bx-approval-flow__stage-detail', 'bx-approval-flow__stage-name',
    'bx-approval-flow__tracker',
  ],
});
