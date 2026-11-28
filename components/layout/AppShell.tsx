import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="bp-app-shell">
      <Sidebar />
      <div className="bp-app-shell__main">
        <TopBar />
        <main className="bp-page-content">{children}</main>
      </div>
    </div>
  );
}
