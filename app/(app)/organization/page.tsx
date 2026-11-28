import { EmptyState, PageHeader } from '@/components/ui';

export default function OrganizationPage() {
  return (
    <>
      <PageHeader title="Mon cabinet" description="Équipe, paramètres, modèles, finance et référentiels." />
      <EmptyState title="Administration du cabinet" description="Les fonctions d’administration existantes seront progressivement regroupées ici." />
    </>
  );
}
