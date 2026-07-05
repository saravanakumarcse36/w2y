/**
 * Centralized, typed access to environment variables. Nothing else in the
 * codebase should read `process.env` directly — that keeps env var names
 * and their required/optional status documented in exactly one place
 * (see docs/ENV_VARS.md for the full list and description of each).
 */

function requireEnv(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const API_BASE_URL: string = requireEnv(
  'NEXT_PUBLIC_API_BASE_URL',
  process.env.NEXT_PUBLIC_API_BASE_URL,
);

export const CDN_URL: string = requireEnv('NEXT_PUBLIC_CDN_URL', process.env.NEXT_PUBLIC_CDN_URL);

export const DEFAULT_LOCALE: string = process.env.NEXT_PUBLIC_DEFAULT_LOCALE ?? 'en';

export const API_TIMEOUT_MS = 10_000;

export const FEATURE_FLAGS = {
  liveChat: process.env.ENABLE_LIVE_CHAT === 'true',
  multiLanguage: process.env.ENABLE_MULTI_LANGUAGE === 'true',
} as const;
