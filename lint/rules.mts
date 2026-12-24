// The lint rules of our own, for what the linter has no rule for. `.oxlintrc.json` loads this
// file as the plugin "confection". Each rule visits the syntax tree of one file.
// lint/rules.test.mts runs each rule on small pieces of code.

import type { RuleTester } from 'oxlint/plugins-dev';

// The linter gives the type of a rule only through its rule tester.
type Rule = Parameters<RuleTester['run']>[1];

// What a rule gives the linter: one function for each kind of syntax node it visits.
type Visitor = ReturnType<NonNullable<Rule['create']>>;

const UNKNOWN = 'unknown switches the type check off. Parse the value with a schema.';
const FIXED_TEXT = 'These words stay English in every language. Take them from the language files with textOf.';
const RECURSION = 'This function calls itself. Use a loop or an explicit stack.';

// `unknown` as a type. The linter has rules for `any`, for a type assertion and for `!`.
const noUnknown: Rule = {
  create: (context) => ({
    TSUnknownKeyword(node) {
      context.report({ node, message: UNKNOWN });
    },
  }),
};

// Words between the tags of an element. Signs alone, such as a colon or a bracket, are the same in the languages of the library.
const noFixedText: Rule = {
  create: (context) => ({
    JSXText(node) {
      if (/\p{L}/u.test(node.value)) {
        context.report({ node, message: FIXED_TEXT });
      }
    },
  }),
};

interface FunctionNames {
  /** The names of the functions the visitor is in, outermost first. */
  readonly inside: readonly (string | undefined)[];
  /** Keeps `inside` up to date while the linter walks the file. */
  readonly visitor: Visitor;
}

// A function is known by the name it is declared with, or by the name of the variable it is
// assigned to. A function with neither has no name to call itself by.
function trackFunctionNames(): FunctionNames {
  const inside: (string | undefined)[] = [];
  const assignedNames = new Map<number, string>();
  const leave = (): void => {
    inside.pop();
  };
  const visitor: Visitor = {
    VariableDeclarator(node) {
      if (node.id.type === 'Identifier' && node.init !== null) {
        assignedNames.set(node.init.start, node.id.name);
      }
    },
    FunctionDeclaration(node) {
      inside.push(node.id?.name);
    },
    'FunctionDeclaration:exit': leave,
    FunctionExpression(node) {
      inside.push(node.id?.name ?? assignedNames.get(node.start));
    },
    'FunctionExpression:exit': leave,
    ArrowFunctionExpression(node) {
      inside.push(assignedNames.get(node.start));
    },
    'ArrowFunctionExpression:exit': leave,
  };
  return { inside, visitor };
}

// A function that calls itself by its own name. Calls through `this` are not followed.
const noRecursion: Rule = {
  create: (context) => {
    const { inside, visitor } = trackFunctionNames();
    return {
      ...visitor,
      CallExpression(node) {
        const { callee } = node;
        if (callee.type === 'Identifier' && inside.includes(callee.name)) {
          context.report({ node, message: RECURSION });
        }
      },
    };
  },
};

export default {
  meta: { name: 'confection' },
  rules: {
    'no-fixed-text': noFixedText,
    'no-recursion': noRecursion,
    'no-unknown': noUnknown,
  },
};
