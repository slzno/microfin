import { Head } from '@inertiajs/react';
import AppearanceTabs from '@microfin/components/laravel/appearance-tabs';
import Heading from '@microfin/components/laravel/heading';
import AppLayout from '@microfin/layouts/app-layout';
import SettingsLayout from '@microfin/layouts/settings/layout';
import type { BreadcrumbItem } from '@microfin/types';
import { edit as editAppearance } from '@microfin/routes/appearance';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Appearance settings',
    href: editAppearance().url
  }
];

export default function Appearance() {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Appearance settings" />

      <h1 className="sr-only">Appearance Settings</h1>

      <SettingsLayout>
        <div className="space-y-6">
          <Heading
            variant="small"
            title="Appearance settings"
            description="Update your account's appearance settings"
          />
          <AppearanceTabs />
        </div>
      </SettingsLayout>
    </AppLayout>
  );
}
