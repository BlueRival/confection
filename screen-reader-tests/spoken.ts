// Compares what the browser gave Orca to say with what Orca said. Only letters and digits count: Orca puts its own marks between the words.
import type { Part, Reading } from './heard.ts';

const letters = (text: string): string =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '');

// What Orca leaves out when it reads a page from start to end, on plain HTML with no component too. A person hears most of it in another way, named here.
// The parts of which it leaves out the name, and reads what is inside:
const NAME_LEFT_OUT: Readonly<Record<string, string>> = {
  group: 'heard when a field of the group has the focus',
  tablist: 'heard when a tab has the focus',
  dialog: 'heard when the dialog opens',
  article: 'the text inside that gives the name is compared by itself',
};
// The parts of which it leaves out everything:
const ALL_LEFT_OUT: Readonly<Record<string, string>> = {
  SvgRoot: 'the texts inside a drawing: Orca says the name of the drawing',
  image: 'the texts inside a drawing: Orca says the name of the drawing',
  listbox: 'heard when the list has the focus',
  option: 'heard when the list has the focus',
  treeitem: 'heard when the tree has the focus',
  alert: 'heard when it appears',
  LabelText: 'the label of an empty field: heard when the field has the focus. The name of a filled field has the same words, and is compared',
  Legend: 'heard when a field of the group has the focus',
  ListMarker: 'the number of an item of a list: Orca says how many items the list has',
};
// A field that is empty is passed over with its name: heard when it has the focus. So is a field whose value is hidden, as a password is.
const EMPTY = ['textbox', 'searchbox', 'combobox', 'spinbutton'];
const HIDDEN_VALUE = /^\u2022*$/u;
// A radio group inside a group: Orca says the name of the outer group only. Heard when a radio button has the focus.
const isInnerRadioGroup = ({ role, inside }: Part): boolean => role === 'radiogroup' && inside.includes('group');

const isLeftOut = (part: Part): boolean => {
  const { role, value, inside } = part;
  return (
    (role !== 'image' && role !== 'SvgRoot' && role in ALL_LEFT_OUT) ||
    role in NAME_LEFT_OUT ||
    inside.some((around) => around in ALL_LEFT_OUT) ||
    (EMPTY.includes(role) && HIDDEN_VALUE.test(value)) ||
    isInnerRadioGroup(part)
  );
};

/** The parts of a sample that Orca did not say, each as its role and its name. */
export function unspoken({ speech, parts }: Reading): string[] {
  const said = letters(speech);
  const isSaid = (name: string): boolean => said.includes(letters(name)) || name.split(/\s+/).every((word) => said.includes(letters(word)));
  return parts.filter((part) => !isLeftOut(part) && !isSaid(part.name)).map((part) => `${part.role} "${part.name}"`);
}

// The words with which Orca says what a part is, and the state it is in.
const KINDS: Readonly<Record<string, (part: Part) => string>> = {
  button: () => 'button',
  DisclosureTriangle: () => 'toggle button',
  link: () => 'link',
  heading: () => 'heading',
  image: () => 'image',
  tab: () => 'page tab',
  slider: () => 'slider',
  checkbox: ({ checked }) => `check box ${{ true: 'checked', mixed: 'partially checked' }[checked] ?? 'not checked'}`,
  radio: ({ checked }) => `${checked === 'true' ? '' : 'not '}selected radio button`,
  switch: ({ checked }) => `${checked === 'true' ? 'on' : 'off'} switch`,
};
// A picture inside a button or a link is said as the button or the link, with the name of the picture.
const SAID_AS = ['button', 'link'];

// How many letters Orca may say between the name of a part and its kind: its state and its description.
const BETWEEN = 40;

/** The parts of a sample that Orca named without saying what they are, or with another state than they have. */
export function wrongKind({ speech, parts }: Reading): string[] {
  const said = letters(speech);
  const isRight = (name: string, kind: string): boolean => {
    for (let at = said.indexOf(name); at !== -1; at = said.indexOf(name, at + 1)) {
      const after = at + name.length;
      if (said.slice(after, after + BETWEEN + kind.length).includes(kind)) {
        return true;
      }
    }
    return false;
  };
  return parts.flatMap((part) => {
    const kind = KINDS[part.role]?.(part);
    const name = letters(part.name);
    return kind === undefined ||
      isLeftOut(part) ||
      (part.role === 'image' && part.inside.some((around) => SAID_AS.includes(around))) ||
      !said.includes(name) ||
      isRight(name, letters(kind))
      ? []
      : [`${part.role} "${part.name}" without "${kind}"`];
  });
}

const NOT = 'not ';

/** Whether the words are said in this order. "checked" is not found in "not checked": that is the opposite. */
export function saysInOrder(speech: string, words: readonly string[]): boolean {
  let from = 0;
  for (const word of words) {
    let at = speech.indexOf(word, from);
    while (at !== -1 && speech.slice(0, at).endsWith(NOT)) {
      at = speech.indexOf(word, at + 1);
    }
    if (at === -1) {
      return false;
    }
    from = at + word.length;
  }
  return true;
}
