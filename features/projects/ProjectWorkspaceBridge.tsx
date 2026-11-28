'use client';

import { useRouter } from 'next/navigation';
import ProjectWorkspace from '@/components/ProjectWorkspace';

export default function ProjectWorkspaceBridge({ projectId }: { projectId: string }) {
  const router = useRouter();
  return <ProjectWorkspace projectId={projectId} onBack={() => router.push('/projects')} />;
}