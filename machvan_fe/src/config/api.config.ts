// Only public configuration; Next.js replaces NEXT_PUBLIC_* at build time.
export function parseApiUrl(value: string | undefined): string {
  const url = new URL(value?.trim() || 'http://localhost:3001/api/v1');
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  )
    throw new Error('Invalid NEXT_PUBLIC_API_URL');
  return url.href.replace(/\/+$/, '');
}
export const apiConfig = {
  baseUrl: parseApiUrl(process.env.NEXT_PUBLIC_API_URL),
  timeoutMs: 20_000,
} as const;
