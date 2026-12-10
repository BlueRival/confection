// Runs the token engines on a config file and prints the token files they make and the report.
import fs from 'node:fs';
import { configSchema } from './config/schema.ts';
import { generateTokens } from './lib/engines/index.ts';
import { registryOf } from './lib/engines/registry.mjs';
import { STOCK_FOLDER } from './pipeline/stock-folder.ts';
import { parseTokenRoles } from './pipeline/token-roles.ts';
import path from 'node:path';

const config = configSchema.parse(JSON.parse(fs.readFileSync(process.argv[2] ?? '/dev/stdin', 'utf8')));
const registry = registryOf(STOCK_FOLDER);
const tokenRoles = parseTokenRoles(fs.readFileSync(path.join(STOCK_FOLDER, 'token-roles.json'), 'utf8'));
const tokens = generateTokens(config, { templatePrefix: 'bx', registry, tokenRoles });
for (const [file, text] of tokens.files) console.log(file, text.length);
console.log(tokens.report.join('\n'));
