import { redirect } from 'next/navigation';
import { getToken } from '@/lib/auth';
import { getMe } from '@/lib/api';
import { Sidebar } from './sidebar';

export default async function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const token = await getToken();
  if (!token) redirect('/login');

  const me = await getMe(token).catch(() => null);
  if (!me) redirect('/login');

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar user={{ fullName: me.fullName, role: me.role, channel: me.channel }} />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
