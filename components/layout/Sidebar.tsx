'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const mainItems = [
  { href: '/dashboard', label: 'Accueil', icon: '⌂' },
  { href: '/projects', label: 'Chantiers', icon: '▣' },
  { href: '/tasks', label: 'Tâches', icon: '✓' },
  { href: '/planning', label: 'Planning', icon: '▤' },
  { href: '/follow-up', label: 'Suivi', icon: '◎' },
  { href: '/companies', label: 'Entreprises', icon: '▥' },
];

const settingsItem = { href: '/organization', label: 'Mon cabinet', icon: '⚙' };

function NavItem({ href, label, icon }: { href: string; label: string; icon: string }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link href={href} className={`bp-nav-item ${active ? 'is-active' : ''}`}>
      <span className="bp-nav-item__icon" aria-hidden="true">{icon}</span>
      <span>{label}</span>
    </Link>
  );
}

export function Sidebar() {
  return (
    <aside className="bp-sidebar">
      <Link href="/dashboard" className="bp-brand" aria-label="BatiPilot - Accueil">
        <span className="bp-brand__mark">BP</span>
        <span>
          <strong>BatiPilot</strong>
          <small>V10.1</small>
        </span>
      </Link>

      <nav className="bp-sidebar__nav" aria-label="Navigation principale">
        {mainItems.map((item) => <NavItem key={item.href} {...item} />)}
      </nav>

      <div className="bp-sidebar__footer">
        <NavItem {...settingsItem} />
        <Link href="/" className="bp-back-legacy">Version actuelle</Link>
      </div>
    </aside>
  );
}
