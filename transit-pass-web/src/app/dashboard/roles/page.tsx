import { redirect } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import { getToken } from '@/lib/auth';
import { getRoles, getPermissions } from '@/lib/api';
import { RoleForm } from './role-form';
import { EditPermissionsList } from './edit-permissions';

export default async function RolesPage() {
  const token = await getToken();
  if (!token) redirect('/login');

  const [roles, permissions] = await Promise.all([
    getRoles(token).catch(() => []),
    getPermissions(token).catch(() => []),
  ]);

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-emerald-600" />
          Rôles &amp; Permissions
        </h1>
        <p className="text-slate-500 text-sm mt-0.5">
          {roles.length} rôle(s) configuré(s)
        </p>
      </div>

      <RoleForm permissions={permissions} />

      {roles.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900">Rôles existants</h2>
          <EditPermissionsList roles={roles} allPermissions={permissions} />
        </div>
      )}
    </div>
  );
}
