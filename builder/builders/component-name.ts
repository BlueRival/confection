/** The name of a component in the entries of the frameworks: CfDataTable for the tag cf-data-table. */
export const componentName = (tag: string): string => tag.replace(/(?:^|-)([a-z0-9])/gu, (_, letter: string) => letter.toUpperCase());
