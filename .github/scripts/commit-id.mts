// The one schema of a git commit id for every script here.

import { z } from 'zod';

/** A git commit id: 40 hex characters in a SHA-1 repository, 64 in a SHA-256 one, as this repository is. */
export const commitIdSchema = z.string().regex(/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/u, 'not a commit id');
