'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ChantiersPortfolio from '@/components/ChantiersPortfolio';
import { Button, Card, PageHeader } from '@/components/ui';

type ProjectSummary = Record<string, unknown> & { id: string };

async function getProjects(): Promise<ProjectSummary[]> {
  const response = await fetch('/api/projects', { cache: 'no-store' });
  if (response.status === 401) {
    window.location.href = '/login';
    return [];
  }
  const body = await response.json();
  if (!response.ok) throw new Error(body?.error ?? 'Erreur API projets');
  return Array.isArray(body) ? body : [];
}

export default function ProjectsWorkspaceV10() {
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      setProjects(await getProjects());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur de chargement');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  if (loading) {
    return <Card><p>Chargement du portefeuille...</p></Card>;
  }

  if (error) {
    return (
      <>
        <PageHeader title="Chantiers" description="Portefeuille projets BatiPilot" />
        <Card>
          <p>{error}</p>
          <Button onClick={() => void load()}>Réessayer</Button>
        </Card>
      </>
    );
  }

  return (
    <ChantiersPortfolio
      projects={projects as any[]}
      open={(id: string) => router.push(`/projects/${id}`)}
      create={() => router.push('/?create=project')}
    />
  );
}