import { AppContent } from '@microfin/components/app-content';
import { AppHeader } from '@microfin/components/app-header';
import { AppShell } from '@microfin/components/app-shell';
import type { AppLayoutProps } from '@microfin/types';

export default function AppHeaderLayout({
                                          children,
                                          breadcrumbs
                                        }: AppLayoutProps) {
  return (
    <AppShell>
      <AppHeader breadcrumbs={breadcrumbs} />
      <AppContent>{children}</AppContent>
    </AppShell>
  );
}
