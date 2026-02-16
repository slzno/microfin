import { AppContent } from '@microfin/components/app-content';
import { AppShell } from '@microfin/components/app-shell';
import { AppSidebar } from '@microfin/components/app-sidebar';
import { AppSidebarHeader } from '@microfin/components/app-sidebar-header';
import type { AppLayoutProps } from '@microfin/types';

export default function AppSidebarLayout({
                                           children,
                                           breadcrumbs = []
                                         }: AppLayoutProps) {
  return (
    <AppShell variant="sidebar">
      <AppSidebar />
      <AppContent variant="sidebar" className="overflow-x-hidden">
        <AppSidebarHeader breadcrumbs={breadcrumbs} />
        {children}
      </AppContent>
    </AppShell>
  );
}
