import { defineCallout } from 'design-system';
import { defineCustomElement as defineCalloutElement } from 'design-system/html/cf-callout.js';
import { TEAMS } from './data';

// A type of callout of this application, by its name in every callout.
defineCallout('alert-saved', { color: 'success', icon: 'bell', heading: 'Alert saved' });
// The page makes its callout in this script, so the script registers it.
defineCalloutElement();

function find<Name extends keyof HTMLElementTagNameMap>(name: Name, id = ''): HTMLElementTagNameMap[Name] {
  const element = document.querySelector<HTMLElementTagNameMap[Name]>(name + id);
  if (element === null) {
    throw new Error(`The page has no ${name}${id}`);
  }
  return element;
}

const form = find('form');
const dialog = find('cf-modal-dialog');
const saved = find('div', '#saved');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const name = fields.get('name');
  const callout = document.createElement('cf-callout');
  callout.variant = 'alert-saved';
  callout.textContent = `${typeof name === 'string' ? name : ''} watches ${TEAMS.find(({ value }) => value === fields.get('team'))?.label}. Email is ${fields.has('email') ? 'on' : 'off'}.`;
  saved.replaceChildren(callout);
});
const close = () => {
  dialog.open = false;
};
find('cf-button', '#ask').addEventListener('click', () => {
  dialog.open = true;
});
find('cf-button', '#cancel').addEventListener('click', close);
dialog.addEventListener('cf-close', close);
find('cf-button', '#remove').addEventListener('click', () => {
  saved.replaceChildren();
  close();
});
