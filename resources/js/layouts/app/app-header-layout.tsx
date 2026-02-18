import { AppHeader } from '@microfin/components/laravel/app-header';
import { AppShell } from '@microfin/components/laravel/app-shell';
import type { AppLayoutProps } from '@microfin/types';
import { AppContent } from '@microfin/components/laravel/app-content';

/**
 * AppHeaderLayout is a layout component that includes a header and content area. It is used for pages that require a header with breadcrumbs.
 *
 * @param children
 * @param breadcrumbs
 * @constructor
 */
export default function AppHeaderLayout({ children, breadcrumbs }: AppLayoutProps) {
  return (
    <AppShell>
      <AppHeader breadcrumbs={breadcrumbs} />
      <AppContent>{children}</AppContent>
    </AppShell>
  );
}
