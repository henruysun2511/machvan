import { GuestOnly, LoginForm } from '@/features/auth';

export default function LoginPage() {
  return (
    <GuestOnly>
      <main className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">Mạch Văn Admin</h1>
          <p className="mt-1 mb-6 text-sm text-slate-500">
            Đăng nhập để quản lý sản phẩm
          </p>
          <LoginForm />
        </div>
      </main>
    </GuestOnly>
  );
}
