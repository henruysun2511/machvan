import { GuestOnly, LoginForm, LoginIntro } from '@/features/auth';
export default function LoginPage() {
  return (
    <GuestOnly>
      <div className="mv-login">
        <LoginIntro />
        <section className="mv-login-form">
          <h2 className="mb-1 text-3xl font-extrabold text-primary-dark">Đăng nhập</h2>
          <p className="mb-6 text-sm text-muted">Dùng tài khoản được đơn vị cấp.</p>
          <LoginForm />
          <p className="mt-5 text-sm text-muted">
            Chưa có tài khoản? Liên hệ quản trị viên của đơn vị.
          </p>
        </section>
      </div>
    </GuestOnly>
  );
}
