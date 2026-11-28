import type { ReactNode } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import '@/styles/v10/tokens.css';
import '@/styles/v10/app-shell.css';
import '@/styles/v10/components.css';

export default function AppLayout({ children }: { children: ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
