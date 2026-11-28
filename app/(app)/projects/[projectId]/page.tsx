import ProjectWorkspaceBridge from '@/features/projects/ProjectWorkspaceBridge';

export default async function ProjectPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  return <ProjectWorkspaceBridge projectId={projectId} />;
}