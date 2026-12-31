import 'dotenv/config';

/** Low-level environment access. Import these helpers only from config files. */
export function readEnv(name: string, fallback: string): string {
  return process.env[name] ?? fallback;
}

export function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

export function integerEnv(name: string, fallback: number, min: number, max: number): number {
  const value = Number(readEnv(name, String(fallback)));
  if (!Number.isSafeInteger(value) || value < min || value > max)
    throw new Error(`Invalid ${name}`);
  return value;
}
