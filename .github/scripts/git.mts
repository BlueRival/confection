// Calls of git, and the identity of the bot that the commits of this automation carry.

import { execFileSync } from 'node:child_process';
import { z } from 'zod';

/** Environment variables, as a process has them. */
export type Environment = Readonly<Record<string, string | undefined>>;

/** Environment variables that one call of git gets on top of those of this process. */
export type GitEnvironment = Readonly<Record<string, string>>;

/** The name and the email address the bot commits with. */
export interface Bot {
  readonly name: string;
  readonly email: string;
}

// Generous: no name and no email address comes near it.
const MAX_IDENTITY_LENGTH = 1000;

const identityTextSchema = z.string().min(1).max(MAX_IDENTITY_LENGTH);

// Where the identity of the bot comes from. The environment holds much more, which passes.
const botEnvironmentSchema = z.object({
  BOT_NAME: identityTextSchema,
  BOT_EMAIL: identityTextSchema,
});

// Generous: no name of a branch comes near it.
const MAX_REF_LENGTH = 1000;

// Where the target branch comes from. A value that is set and empty is a mistake of the
// caller, not a request for origin/main.
const baseRefEnvironmentSchema = z.object({
  BASE_REF: z.string().min(1).max(MAX_REF_LENGTH).default('origin/main'),
});

/**
 * Runs git in a repository and returns what it printed. A failure throws with git's own
 * message. `environment` adds to the environment of that one call.
 */
export function git(
  repo: string,
  args: readonly string[],
  environment: GitEnvironment = {},
): string {
  return execFileSync('git', args, {
    cwd: repo,
    encoding: 'utf8',
    env: { ...process.env, ...environment },
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

/** For a question git answers with its exit status. */
export function gitSucceeds(repo: string, args: readonly string[]): boolean {
  try {
    git(repo, args);
    return true;
  } catch {
    return false;
  }
}

/**
 * The target branch as this clone knows it: what BASE_REF names, or origin/main when
 * BASE_REF is not set. Throws when BASE_REF is set and empty.
 */
export function baseRefOf(environment: Environment): string {
  const parsed = baseRefEnvironmentSchema.safeParse(environment);
  if (!parsed.success) {
    throw new Error(
      'BASE_REF is not valid. Name the target branch as this clone knows it, ' +
        'or leave BASE_REF out for origin/main.',
    );
  }
  return parsed.data.BASE_REF;
}

/** The bot that BOT_NAME and BOT_EMAIL name. Throws when one of them is missing. */
export function botOf(environment: Environment): Bot {
  const parsed = botEnvironmentSchema.safeParse(environment);
  if (!parsed.success) {
    throw new Error('BOT_NAME and BOT_EMAIL are required');
  }
  return { name: parsed.data.BOT_NAME, email: parsed.data.BOT_EMAIL };
}

/**
 * The commits this automation writes carry the bot as author and committer. They go in as
 * environment variables: git prefers them over its configuration, so an identity inherited
 * from the caller cannot replace the bot.
 */
export function identity(bot: Bot): GitEnvironment {
  return {
    GIT_AUTHOR_NAME: bot.name,
    GIT_AUTHOR_EMAIL: bot.email,
    ...committer(bot),
  };
}

/** The bot as committer only: the commit keeps the author it has. */
export function committer(bot: Bot): GitEnvironment {
  return {
    GIT_COMMITTER_NAME: bot.name,
    GIT_COMMITTER_EMAIL: bot.email,
  };
}
