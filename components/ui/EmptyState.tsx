import type { ReactNode } from 'react';
import { Card } from './Card';

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <Card className="bp-empty-state">
      <div className="bp-empty-state__icon" aria-hidden="true">+</div>
      <h2>{title}</h2>
      <p>{description}</p>
      {action ? <div>{action}</div> : null}
    </Card>
  );
}
