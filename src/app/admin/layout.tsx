import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';

import { requireAuth } from '@/server/security/session';
import { ContactSubmissionService } from '@/server/services/ContactSubmissionService';
import { SettingsService } from '@/server/services/SettingsService';
import { AdminLayoutShell } from '@/components/Admin/AdminLayoutShell';

export default async function AdminLayout({ children }: { children: ReactNode }) {
  try {
    const session = await requireAuth();
    const [siteContent, unreadContactCount] = await Promise.all([
      SettingsService.getSiteContent(),
      ContactSubmissionService.countUnread().catch(() => 0),
    ]);
    return (
      <AdminLayoutShell
        user={session.user!}
        profile={siteContent.profile}
        unreadContactCount={unreadContactCount}
      >
        {children}
      </AdminLayoutShell>
    );
  } catch {
    const headerList = await headers();
    const invokePath = headerList.get('x-invoke-path') ?? '';
    const pathname = invokePath.split('?')[0];
    const target =
      pathname.startsWith('/admin') && pathname !== '/admin' ? pathname : '/admin/dashboard';
    redirect(`/login?next=${encodeURIComponent(target)}`);
  }
}
