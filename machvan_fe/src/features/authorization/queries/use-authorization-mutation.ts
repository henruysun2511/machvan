'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { syncAuthorization } from '@/features/authorization/utils/sync-authorization';
import { ApiError, getApiErrorCode } from '@/lib/api-error';
import { authorizationKeys } from './authorization-query.keys';

export function useAuthorizationMutation<TInput, TResult>(
  mutationFn: (input: TInput) => Promise<TResult>,
  successMessage: string,
) {
  const queryClient = useQueryClient();
  const revision = useAuthStore((s) => s.revision);
  const current = () => useAuthStore.getState().revision === revision;
  return useMutation({
    mutationFn: (input: TInput) => {
      if (!current()) throw new ApiError('Phiên đã thay đổi', 401, 'SESSION_CHANGED');
      return mutationFn(input);
    },
    onSuccess: () => {
      if (!current()) return;
      void queryClient.invalidateQueries({ queryKey: authorizationKeys.all() });
      toast.success(successMessage);
      void syncAuthorization();
    },
    onError: (error) => {
      if (current() && getApiErrorCode(error) === 'CONCURRENT_MODIFICATION')
        void queryClient.invalidateQueries({ queryKey: authorizationKeys.all() });
    },
  });
}
