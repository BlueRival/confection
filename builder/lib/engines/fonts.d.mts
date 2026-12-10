import type { NormalizedConfig } from './config.ts';
import type { Registry } from './registry.mjs';
import type { TokenRoles } from '../../pipeline/token-roles.ts';

/** The text of the font token file: the family stacks of the three roles, the size order, and the icon style, with the prefix of the system in place of the template's. */
export function fontFile(cfg: NormalizedConfig, registry: Registry): string;

/** The text of the semantic type token file, with the prefix of the system in place of the template's. */
export function typeFile(cfg: NormalizedConfig, registry: Registry): string;

/** A copy of a token tree (maps, lists, objects, and values) in which each key of an object that is `templatePrefix` is `prefix`. The copy is made by a loop, not by recursion. */
export function renamePrefix<Tree>(root: Tree, prefix: string, templatePrefix: string): Tree;

/** One line that names every family in use that has no full test run, or no line. */
export function untestedReport(cfg: NormalizedConfig): string[];

/** A line for each weight that a role asks for and its family does not have. The weights are those of the registry's type files. */
export function weightReport(cfg: NormalizedConfig, registry: Registry, roles: TokenRoles): string[];
