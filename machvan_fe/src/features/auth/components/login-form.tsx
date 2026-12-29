'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Button, FormField, Input } from '@/components/ui';
import { ROUTES } from '@/constants/routes';
import { extractErrorMessage } from '@/lib/api-error';
import { loginSchema, type LoginInput } from '../schemas/auth.schema';
import { authService } from '../services/auth.service';
import { useAuthStore } from '../store/use-auth-store';
import { broadcastAuthEvent } from '../utils/auth-channel';

export function LoginForm() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: LoginInput) => {
    setSubmitting(true);
    try {
      const data = await authService.login(values);
      setSession(data.access_token, data.user);
      broadcastAuthEvent({ type: 'LOGIN' });
      toast.success('Đăng nhập thành công');
      router.replace(ROUTES.PRODUCTS);
    } catch (error) {
      toast.error('Đăng nhập thất bại', {
        description: extractErrorMessage(error),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <FormField label="Email" error={errors.email?.message}>
        <Input
          type="email"
          autoComplete="email"
          {...register('email')}
          placeholder="admin@machvan.vn"
        />
      </FormField>

      <FormField label="Mật khẩu" error={errors.password?.message}>
        <Input
          type="password"
          autoComplete="current-password"
          {...register('password')}
          placeholder="••••••••"
        />
      </FormField>

      <Button type="submit" disabled={submitting} className="w-full py-2.5">
        {submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
      </Button>
    </form>
  );
}
