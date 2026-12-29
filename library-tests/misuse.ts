// Wrong uses of the types of the library. The compiler must refuse each line that ends with "does not compile: <why>", and no other line.
// library-tests/types.test.ts compiles this file as an application would, and builder/tsconfig.json leaves it out of the type check of the project.
import 'confection';
import { CfButton as CfButtonOfAstro, CfDataTable as CfDataTableOfAstro } from 'confection/astro/components';
import type { CfButton as CfButtonOfEmber, CfModalDialog as CfModalDialogOfEmber } from 'confection/ember';
import { CfButton as CfButtonOfSolid, CfModalDialog as CfModalDialogOfSolid } from 'confection/solid';
import { CfButton as CfButtonOfSolid1, CfModalDialog as CfModalDialogOfSolid1 } from 'confection/solid-1';

const button = document.createElement('cf-button');
button.variant = 'loud'; // does not compile: a variant is one of the listed values
button.size = 'xl'; // does not compile: a size is sm, md or lg
button.disabled = 'yes'; // does not compile: disabled is true or false
button.type = 'link'; // does not compile: a button type is button, submit or reset
button.iconStart = 'no-such-icon'; // does not compile: an icon is one of the icon set
button.colour = 'red'; // does not compile: a button has no such setting
button.variant = 'primary';

const select = document.createElement('cf-select');
select.error = 3; // does not compile: an error is a text

const banner = document.createElement('cf-alert-banner');
banner.addEventListener('cf-close', (event) => event.detail.reason === 'timeout'); // does not compile: the reason is close-button only
banner.addEventListener('cf-close', (event) => event.detail.by); // does not compile: the event carries no such detail

const bars = document.createElement('cf-bar-chart');
bars.data = [{ label: 'May', value: 3, region: { name: 'West' }, since: new Date(0) }];
bars.data = [{ label: 'May', onPick: () => 'West' }]; // does not compile: a field of a row holds data, not a function
bars.addEventListener('cf-point-focus', (event) => event.detail.value?.toFixed());
bars.addEventListener('cf-point-focus', (event) => event.detail.total); // does not compile: the reading of a bar has no total

const drawing = document.createElement('cf-echart');
drawing.option = { tooltip: { formatter: (point: { name: string }) => point.name }, series: [{ type: 'bar', data: [1, 2] }] };
const symbolDrawing = document.createElement('cf-echart');
symbolDrawing.option = { series: Symbol('bar') }; // does not compile: an option holds values and functions

const cards = document.createElement('cf-card-collection');
cards.cards = [{ title: 'Report', status: { label: 'Done', tone: 'success' }, pages: 12 }];
const openCards = document.createElement('cf-card-collection');
openCards.cards = [{ title: 'Report', open: () => true }]; // does not compile: a field of a card holds data, not a function

const combobox = document.createElement('cf-combobox');
combobox.addEventListener('cf-filter-error', (event) => event.detail.error.message);
combobox.addEventListener('cf-filter-error', (event) => event.detail.error.status); // does not compile: the error is an Error

const filters = document.createElement('cf-filter-bar');
filters.addEventListener('cf-filters-change', (event) => event.detail.filters.map(({ value }) => value.trim())); // does not compile: a value may be no text

CfButtonOfAstro({ variant: 'secondary', id: 'save', 'data-from': 'page', 'class:list': ['wide'] });
CfButtonOfAstro({ variant: 'secnodary' }); // does not compile: the variant is not one of the button
CfDataTableOfAstro({ rows: 'Denver' }); // does not compile: the rows are a list
CfButtonOfAstro({ onClick: () => true }); // does not compile: Astro has no handlers

const inEmber: Partial<(typeof CfButtonOfEmber)['signature']['Args']> = { variant: 'secondary' };
inEmber.variant = 'secnodary'; // does not compile: the variant is not one of the button

CfButtonOfSolid({ variant: 'secondary', id: 'save', onClick: (event) => event.currentTarget.variant });
CfButtonOfSolid({ variant: 'secnodary' }); // does not compile: the variant is not one of the button
CfModalDialogOfSolid({ heading: 'Delete?', onCfClose: (event) => event.detail.reason });
CfModalDialogOfSolid({ heading: 'Delete?', onCfClose: (event) => event.detail.by }); // does not compile: the event carries no such detail
CfButtonOfSolid1({ variant: 'secondary', id: 'save', onClick: (event) => event.currentTarget.variant });
CfButtonOfSolid1({ variant: 'secnodary' }); // does not compile: the variant is not one of the button
CfModalDialogOfSolid1({ heading: 'Delete?', onCfClose: (event) => event.detail.reason });
CfModalDialogOfSolid1({ heading: 'Delete?', onCfClose: (event) => event.detail.by }); // does not compile: the event carries no such detail
const dialogInEmber: Partial<(typeof CfModalDialogOfEmber)['signature']['Args']> = { onCfClose: (event) => event.detail.reason };
dialogInEmber.onCfClose = (event) => event.detail.by; // does not compile: the event carries no such detail
