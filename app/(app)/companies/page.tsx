import { EmptyState, PageHeader } from '@/components/ui';

export default function CompaniesPage() {
  return (
    <>
      <PageHeader title="Entreprises" description="Référentiel partenaires, métiers, contacts et conformité." />
      <EmptyState title="Base entreprises" description="Le référentiel actuel sera migré vers cette nouvelle expérience." />
    </>
  );
}
