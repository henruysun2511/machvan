'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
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
  const [showPassword, setShowPassword] = useState(false);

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
      router.replace(ROUTES.ADMIN);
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
          placeholder="ten@donvi.vn"
          className="min-h-12 bg-soft"
        />
      </FormField>

      <div className="relative">
        <FormField label="Mật khẩu" error={errors.password?.message}>
          <Input
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            {...register('password')}
            placeholder="••••••••"
            className="min-h-12 bg-soft pr-12"
          />
        </FormField>

        <Button
          variant="ghost"
          size="icon"
          className="absolute right-1.5 top-7"
          aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
          aria-pressed={showPassword}
          onClick={() => setShowPassword((v) => !v)}
        >
          {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </Button>
      </div>

      {errors.root?.message && (
        <p role="alert" className="text-sm text-danger">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" disabled={submitting} className="w-full min-h-12">
        {submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
      </Button>
    </form>
  );
}
