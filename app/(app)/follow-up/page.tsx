import { EmptyState, PageHeader } from '@/components/ui';

export default function FollowUpPage() {
  return (
    <>
      <PageHeader title="Suivi" description="Documents, signatures, validations et relances en attente." />
      <EmptyState title="Suivi et relances" description="Cette vue regroupera tous les éléments attendus de tiers." />
    </>
  );
}
