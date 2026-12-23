import { AdminHead, BackLink } from '@/components/admin/ui';

export default function PanelNotFound() {
  return (
    <>
      <AdminHead title="Not found" />
      <p>This item may have been deleted.</p>
      <BackLink href="/admin">Go to the dashboard</BackLink>
    </>
  );
}
