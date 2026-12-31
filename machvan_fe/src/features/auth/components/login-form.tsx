'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Button, FormField, Input } from '@/components/ui';
import { ROUTES } from '@/constants/routes';
import { applyFormApiError } from '@/lib/form-error';
import { loginSchema, type LoginInput } from '../schemas/auth.schema';
import { loginSession } from '../utils/refresh-session';

export function LoginForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: LoginInput) => {
    setSubmitting(true);
    try {
      await loginSession(values);
      toast.success('Đăng nhập thành công');
      router.replace(ROUTES.PRODUCTS);
    } catch (error) {
      applyFormApiError(error, setError, ['email', 'password']);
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

      {errors.root?.message && (
        <p role="alert" className="text-sm text-red-600">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" disabled={submitting} className="w-full py-2.5">
        {submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
      </Button>
    </form>
  );
}
