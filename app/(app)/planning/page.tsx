import { EmptyState, PageHeader } from '@/components/ui';

export default function PlanningPage() {
  return (
    <>
      <PageHeader title="Planning" description="Planning de charge du cabinet et visibilité multi-projets." />
      <EmptyState title="Planning de charge" description="Le planning équipe existant sera intégré ici sans duplication des données." />
    </>
  );
}
