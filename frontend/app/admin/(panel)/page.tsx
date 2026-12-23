import { DashboardView } from '@/components/admin/dashboard';
import { requireAdmin } from '@/lib/session';

export default async function DashboardPage() {
  await requireAdmin();
  return <DashboardView />;
}
