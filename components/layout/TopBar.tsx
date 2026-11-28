'use client';

import { usePathname } from 'next/navigation';

const labels: Record<string, string> = {
  dashboard: 'Accueil',
  projects: 'Chantiers',
  tasks: 'T�ches',
  planning: 'Planning',
  'follow-up': 'Suivi',
  companies: 'Entreprises',
  prospects: 'Prospects',
  documents: 'Documents',
  search: 'Recherche',
  organization: 'Mon cabinet',
};

export function TopBar() {
  const pathname = usePathname();
  const firstSegment = pathname.split('/').filter(Boolean)[0] ?? 'dashboard';
  const label = labels[firstSegment] ?? 'BatiPilot';

  return (
    <header className="bp-topbar">
      <div>
        <strong>{label}</strong>
        <small> BatiPilot V10.1</small>
      </div>
      <div className="bp-topbar__actions">
        <button type="button" className="bp-search-button" aria-label="Rechercher">
          <span aria-hidden="true">?</span>
          <span>Rechercher</span>
          <kbd>/</kbd>
        </button>
        <span className="bp-avatar" aria-label="Compte utilisateur">SG</span>
      </div>
    </header>
  );
}
