import { QueryClient } from '@tanstack/react-query';
import { toApiError } from './api-error';

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        retry: (count, error) => {
          const status = toApiError(error).status;
          return count < 1 && (status === undefined || status >= 500);
        },
        refetchOnWindowFocus: false,
      },
      mutations: { retry: false },
    },
  });
}
let browserClient: QueryClient | undefined;
export function getQueryClient() {
  if (typeof window === 'undefined') return makeQueryClient();
  return (browserClient ??= makeQueryClient());
}
export function clearQuerySession() {
  if (browserClient) {
    void browserClient.cancelQueries();
    browserClient.clear();
  }
}
