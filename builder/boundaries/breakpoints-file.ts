// The breakpoints of a work project (dist/tokens/json/breakpoints.json): written by the tokens step, read by the explorer pages. This is its one definition: the writer's test proves what it writes parses here, and its reader reads it through readBreakpointsFile or parseBreakpointsFile.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { BuilderError, messageOf } from '../pipeline/builder-error.ts';
import { parsedJson } from '../pipeline/schemas.ts';

/** The path of the breakpoints file in a work project. */
/** The name of the custom media of a size class (`--ec-size-medium`): the one place that makes it, for the custom media file of the tokens and for the pages that show it. */
export const customMediaName = (prefix: string, sizeClass: string): string => `--${prefix}-size-${sizeClass}`;

export const BREAKPOINTS_FILE = 'dist/tokens/json/breakpoints.json';

/** The size classes and where each begins, in pixels, by the name of the size class. */
export const breakpointsFileSchema = z.record(z.string().min(1), z.number().min(0)).readonly();
export type BreakpointsFile = z.infer<typeof breakpointsFileSchema>;

/** The breakpoints as a typed value, from their text. Text that is not JSON, or data that does not parse, is a builder error that names the file and the problem. */
export const parseBreakpointsFile = (text: string): BreakpointsFile => parsedJson(breakpointsFileSchema, text, BREAKPOINTS_FILE);

function textOf(workDir: string): string {
  try {
    return fs.readFileSync(path.join(workDir, BREAKPOINTS_FILE), 'utf8');
  } catch (error) {
    throw new BuilderError(`${BREAKPOINTS_FILE}: ${messageOf(error)}`);
  }
}

/** The breakpoints of the work directory. A file that is missing, is not JSON, or does not parse is a builder error that names the file. */
export const readBreakpointsFile = (workDir: string): BreakpointsFile => parseBreakpointsFile(textOf(workDir));
