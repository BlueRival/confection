#!/usr/bin/env node
// The program `confection`. It is compiled into builder/compiled, two folders below the folder of the package.
import path from 'node:path';
import { runCommand } from './run-command.ts';

process.exitCode = await runCommand(
  process.argv.slice(2),
  { confection: path.resolve(import.meta.dirname, '..', '..'), application: process.cwd() },
  { print: console.log },
);
