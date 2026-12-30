/** The name of a component in the entries of the frameworks: CfDataTable for the tag cf-data-table. */
export const componentName = (tag: string): string => tag.replace(/(?:^|-)([a-z0-9])/gu, (_, letter: string) => letter.toUpperCase());

/** The type of the settings of a component, with each event by its name in an application: onCfBeforeClose, where Stencil writes onCf-before-close. */
export const SETTINGS_TYPE = `type Camel<Name extends string> = Name extends \`\${infer Start}-\${infer Rest}\` ? \`\${Start}\${Capitalize<Camel<Rest>>}\` : Name;
type Settings<Own> = { [Name in keyof Own as Name extends \`on\${string}\` ? Camel<Name> : Name]: Own[Name] };
`;
