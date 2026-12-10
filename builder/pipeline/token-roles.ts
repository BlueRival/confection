// The token roles: which token of the template fills each role that the factory needs. A role is a name of the factory, `<area>.<use>`, where the use is the
// name the factory's code gives the value (`office.cell-padding`, `office.canvas`). A template declares its roles in `.factory/token-roles.json`, and the
// factory reads the token names from there, so that its code names no token of the product. This is the one definition of the file: the factory's mock
// template and the real template are both tested against it. The file grows one area at a time; today it holds the roles of the Office service, the token engines, the agent files, and the specimens.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { BuilderError, messageOf } from './builder-error.ts';
import { parsedJson } from './schemas.ts';

/** The file of the token roles, below the template. */
export const TOKEN_ROLES_FILE = '.factory/token-roles.json';

/** The roles of the Office service: the color table of the model (the key of the table follows `office.`), the three font stacks, the lengths, the prefix of the chart colors, and the groups of the numbered categorical colors, of the status colors, and of the type styles. */
export const OFFICE_ROLES = [
  'office.canvas', 'office.surfaceSubtle', 'office.surfaceSunken', 'office.brandSurface', 'office.brandSubtle',
  'office.text', 'office.textSecondary', 'office.textInverse', 'office.onBrand', 'office.link', 'office.linkVisited',
  'office.borderSubtle', 'office.borderDefault', 'office.borderStrong', 'office.borderBrand', 'office.primary', 'office.onPrimary',
  'office.family-display', 'office.family-text', 'office.family-mono',
  'office.border-thin', 'office.border-thick', 'office.border-heavy',
  'office.band-height', 'office.band-line-height', 'office.band-thick', 'office.band-thin', 'office.rule',
  'office.logo-height', 'office.figure-height', 'office.header-height', 'office.letterhead-height',
  'office.cover-before', 'office.cover-after', 'office.page-margin', 'office.header-footer',
  'office.spacing-before', 'office.spacing-after', 'office.numbering-indent', 'office.default-tab-stop',
  'office.cell-padding', 'office.row-padding', 'office.level-before',
  'office.slide-margin', 'office.slide-gap', 'office.slide-top', 'office.footer-height', 'office.footer-bottom',
  'office.title-row-height', 'office.head-row-height',
  'office.categorical', 'office.categorical-numbered', 'office.status', 'office.type',
] as const;
export const officeRoleSchema = z.enum(OFFICE_ROLES);
export type OfficeRole = z.infer<typeof officeRoleSchema>;

/**
 * The roles of the token engines whose value is one token or the start of a group of tokens: the tokens that decide a fact the engines state (which colors are brand colors,
 * the dark canvas, the ink of the shadow), the groups of the semantic colors that the engines write by the role table of the template (the colors of the actions of the
 * warning and the accent, the data visualization colors, the band), the start of the chart colors, and the start of the font weights.
 */
export const ENGINE_ROLES = [
  'engines.brand-text', 'engines.brand-fill', 'engines.brand-warning', 'engines.dark-canvas', 'engines.accent-action', 'engines.ink',
  'engines.brand-border', 'engines.warning-actions', 'engines.accent-actions', 'engines.chart-colors', 'engines.dataviz', 'engines.band', 'engines.font-weight',
] as const;
/** The one role of the engines whose value is a list, in `lists`: the pairs of tokens whose contrast the engines check. */
export const CONTRAST_PAIRS_ROLE = 'engines.contrast-pairs';

/** The roles of the agent files whose value is one token name: the start of the brand colors, of the chart colors, of the font families, and of the type tokens. */
export const AGENT_SPEC_ROLES = ['agent-spec.brand-colors', 'agent-spec.chart-colors', 'agent-spec.font-family', 'agent-spec.type'] as const;
/**
 * The roles of the agent files whose value is a list of token names, in `lists`: the groups of the primitives that the files list, the groups whose description is
 * left out, the groups of colors that are one level deeper than the others, and the groups whose description adds meaning.
 */
export const AGENT_SPEC_LIST_ROLES = [
  'agent-spec.primitive-groups', 'agent-spec.undescribed-groups', 'agent-spec.nested-color-groups', 'agent-spec.described-groups',
] as const;

/**
 * The roles of the explorer's specimens whose value is one token name or the start of a group of tokens: the white, the step of the space scale that the scale leaves out,
 * the start of the weight tokens, the groups of the grid (columns, margins, gutters), the widest content, the type tokens, the durations and the easings of motion, and the chart colors.
 */
export const SPECIMEN_ROLES = [
  'specimen.white', 'specimen.space-zero', 'specimen.font-weight',
  'specimen.grid-columns', 'specimen.grid-margin', 'specimen.grid-gutter', 'specimen.content-max-width',
  'specimen.type', 'specimen.motion-duration', 'specimen.motion-easing', 'specimen.dataviz',
] as const;

/** The role of the token files whose value is the start of a group of tokens: the group whose dimensions are written in rem. */
export const TOKENS_ROLES = ['tokens.space'] as const;

/** The roles whose value is one token name. */
export const TOKEN_ROLE_NAMES = [...OFFICE_ROLES, ...ENGINE_ROLES, ...AGENT_SPEC_ROLES, ...SPECIMEN_ROLES, ...TOKENS_ROLES] as const;
export type TokenRoleName = (typeof TOKEN_ROLE_NAMES)[number];

/** The name of a token, or the start of the names of a group of tokens (it ends with a dot): lower case letters, digits, dots, and hyphens. */
const tokenNameSchema = z.string().regex(/^[a-z0-9][a-z0-9.-]*$/, 'a token name: lower case letters, digits, "." and "-"');

const tokenNameListSchema = z.array(tokenNameSchema).readonly();

/** A pair of tokens whose contrast is checked: the text token, the token it sits on, the least ratio, and whether a system may lack both (the pair is then left out). */
const contrastPairSchema = z.strictObject({ fg: tokenNameSchema, bg: tokenNameSchema, min: z.number().positive(), optional: z.boolean().optional() }).readonly();
export type ContrastPair = z.infer<typeof contrastPairSchema>;

/**
 * The token roles file: every role of an area that the factory has, each with a token name (`roles`), and the roles whose value is a list (`lists`).
 * A role that is missing, and a role that the factory does not have, are both refused.
 */
export const tokenRolesSchema = z
  .strictObject({
    roles: z.record(z.enum(TOKEN_ROLE_NAMES), tokenNameSchema).readonly(),
    lists: z
      .strictObject({
        [CONTRAST_PAIRS_ROLE]: z.array(contrastPairSchema).readonly(),
        'agent-spec.primitive-groups': tokenNameListSchema,
        'agent-spec.undescribed-groups': tokenNameListSchema,
        'agent-spec.nested-color-groups': tokenNameListSchema,
        'agent-spec.described-groups': tokenNameListSchema,
      })
      .readonly(),
  })
  .readonly();
export type TokenRoles = z.infer<typeof tokenRolesSchema>;

/** The token that fills a role. The file is complete by its schema. */
export const tokenOf = (roles: TokenRoles, name: TokenRoleName): string => roles.roles[name];

/** The token roles as a typed value, from their text. Text that is not JSON, or data that does not parse, is a builder error that names the file and the problem. */
export const parseTokenRoles = (text: string): TokenRoles => parsedJson(tokenRolesSchema, text, TOKEN_ROLES_FILE);

/** The token roles of the template in `templateDir`. A file that is missing, is not JSON, or does not parse is a builder error that names the file. */
export function loadTokenRoles(templateDir: string): TokenRoles {
  try {
    return parseTokenRoles(fs.readFileSync(path.join(templateDir, TOKEN_ROLES_FILE), 'utf8'));
  } catch (error) {
    if (error instanceof BuilderError) throw error;
    throw new BuilderError(`${TOKEN_ROLES_FILE}: ${messageOf(error)}`);
  }
}
