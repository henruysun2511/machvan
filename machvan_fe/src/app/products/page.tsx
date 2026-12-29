import { AppShell } from '@/components/layout';
import { AuthGuard } from '@/features/auth';
import { ProductsView } from '@/features/products';

export default function ProductsPage() {
  return (
    <AuthGuard>
      <AppShell>
        <ProductsView />
      </AppShell>
    </AuthGuard>
  );
}
