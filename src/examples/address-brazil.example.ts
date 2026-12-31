import type { Example } from '../../spec-support/sample.ts';
import { type AddressField, addressSamples, named } from './address-parts.ts';

const REGIONS = named(
  'Acre, Alagoas, Amapá, Amazonas, Bahia, Ceará, Distrito Federal, Espírito Santo, Goiás, Maranhão, Mato Grosso, Mato Grosso do Sul, Minas Gerais, Pará, Paraíba, Paraná, Pernambuco, Piauí, Rio de Janeiro, Rio Grande do Norte, Rio Grande do Sul, Rondônia, Roraima, Santa Catarina, São Paulo, Sergipe, Tocantins',
);

const FIELDS: readonly AddressField[] = [
  {
    name: 'postal',
    label: 'Postal code (CEP)',
    columns: 4,
    autocomplete: 'postal-code',
    digits: true,
    missing: 'Enter a postal code',
    pattern: [String.raw`\d{5}-?\d{3}`, 'Enter a postal code with 8 digits, such as 01310-100'],
  },
  { name: 'street', label: 'Street', columns: 8, missing: 'Enter a street' },
  { name: 'number', label: 'Number', columns: 3, missing: 'Enter a number, or S/N' },
  { name: 'complement', label: 'Flat or block', columns: 4 },
  { name: 'neighborhood', label: 'Neighborhood', columns: 5, autocomplete: 'address-level3', missing: 'Enter a neighborhood' },
  { name: 'city', label: 'City', columns: 7, autocomplete: 'address-level2', missing: 'Enter a city' },
  { name: 'state', label: 'State', columns: 5, autocomplete: 'address-level1', missing: 'Choose a state', choices: REGIONS },
];

export const example: Example = {
  title: 'Brazil',
  group: 'Address Forms',
  description:
    'The postal code (CEP) comes first: in most cities it names the street, so a page can fill in the rest from it. The number, the flat or block (complemento) and the neighborhood are fields of their own. The rules of the `form` check the answers, and `autocomplete` lets the browser fill in each part.',
  samples: addressSamples('Delivery address', FIELDS, {
    postal: '01310-100',
    street: 'Avenida Paulista',
    number: '1000',
    complement: 'Apto 52',
    neighborhood: 'Bela Vista',
    city: 'São Paulo',
    state: 'São Paulo',
  }),
};
