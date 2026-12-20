import { portrait } from '../../../shared/sample-portrait.ts';
import type { Sample } from '../../../../spec-support/sample.ts';

const MARIA = { name: 'Maria Santos', src: portrait('#cfe3ea', '#2f5d7c') };
const JAMES = { name: 'James Whitaker', color: 'cyan-10' };
const AIKO = { name: 'Aiko Tanaka', src: portrait('#f6dcc0', '#7a5a86') };
const OMAR = { name: 'Omar Haddad' };
const PRIYA = { name: 'Priya Nair', src: portrait('#dfe9d4', '#5f7f52') };
const LENA = { name: 'Lena Fischer' };

export const samples: readonly Sample[] = [
  {
    name: 'More people than fit',
    tag: 'cf-avatar-group',
    settings: { label: 'Members of the project', people: [MARIA, JAMES, AIKO, OMAR, PRIYA, LENA] },
    html: '',
  },
  { name: 'Everyone shown, small', tag: 'cf-avatar-group', settings: { label: 'Reviewers', size: 'sm', people: [OMAR, PRIYA, JAMES] }, html: '' },
  {
    name: 'Large, two shown',
    tag: 'cf-avatar-group',
    settings: { label: 'Owners of the account', size: 'lg', max: 2, people: [AIKO, LENA, MARIA, OMAR] },
    html: '',
  },
];
