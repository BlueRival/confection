// Tests for the module of values that components read.
import { expect, test } from 'vitest';
import { valuesModule } from './build-values.ts';

const VALUES = {
  brand: { name: 'Example', formalName: 'Example', adjective: 'Example', officialSite: false, officialWebsite: '', footerLink: '', serviceName: '' },
  band: { count: 3 },
  theme: { default: 'light' as const },
  scales: { info: 'teal' },
  place: { region: '', postalCode: '' },
  fiscal: { startMonth: 'July', startMonthNumber: 7 },
};

test('names the scale of the info color as a type, so a setting can list it', () => {
  expect(valuesModule(VALUES)).toContain("export type InfoScale = 'teal';");
});
