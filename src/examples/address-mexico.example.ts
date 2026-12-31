import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples, named } from './address-parts.ts';

const REGIONS = named(
  'Aguascalientes, Baja California, Baja California Sur, Campeche, Chiapas, Chihuahua, Ciudad de México, Coahuila, Colima, Durango, Estado de México, Guanajuato, Guerrero, Hidalgo, Jalisco, Michoacán, Morelos, Nayarit, Nuevo León, Oaxaca, Puebla, Querétaro, Quintana Roo, San Luis Potosí, Sinaloa, Sonora, Tabasco, Tamaulipas, Tlaxcala, Veracruz, Yucatán, Zacatecas',
);

const FIELDS: readonly AddressField[] = [
  {
    name: 'postal',
    label: 'Postal code',
    columns: 4,
    autocomplete: 'postal-code',
    digits: true,
    missing: 'Enter a postal code',
    pattern: [String.raw`\d{5}`, 'Enter a postal code with 5 digits, such as 06700'],
  },
  { name: 'state', label: 'State', columns: 8, autocomplete: 'address-level1', missing: 'Choose a state', choices: REGIONS },
  { name: 'municipality', label: 'Municipality or borough', columns: 6, autocomplete: 'address-level2', missing: 'Enter a municipality or borough' },
  { name: 'neighborhood', label: 'Neighborhood (colonia)', columns: 6, autocomplete: 'address-level3', missing: 'Enter a neighborhood' },
  { name: 'street', label: 'Street', columns: 5, missing: 'Enter a street' },
  { name: 'number', label: 'Building number', columns: 3, missing: 'Enter a number, or S/N' },
  { name: 'inside', label: 'Inside number', columns: 4 },
];

export const example: Example = {
  title: 'Mexico',
  group: 'Address Forms',
  description:
    'The postal code comes first, because it settles the state, the municipality and a short list of neighborhoods (colonias). The number of the building and the number inside it are two fields. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, {
    postal: '06700',
    state: 'Ciudad de México',
    municipality: 'Cuauhtémoc',
    neighborhood: 'Roma Norte',
    street: 'Calle Orizaba',
    number: '120',
    inside: '4',
  }),
};
