// Next.js statically replaces direct NEXT_PUBLIC_* reads during build.
// Only public configuration belongs in this file.
export const apiConfig = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1',
} as const;
