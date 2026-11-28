import { EmptyState, PageHeader } from '@/components/ui';

export default function TasksPage() {
  return (
    <>
      <PageHeader title="Tâches" description="Ce que vous devez faire et ce que BatiPilot attend de vous." />
      <EmptyState title="Centre d’actions" description="Les tâches globales et actions système seront consolidées dans cette vue." />
    </>
  );
}
