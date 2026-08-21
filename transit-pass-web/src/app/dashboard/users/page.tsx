import { redirect } from 'next/navigation';
import { UserX } from 'lucide-react';
import { getToken } from '@/lib/auth';
import { getUsers, getRoles } from '@/lib/api';
import { UserForm } from './user-form';
import { DeactivateButton } from './deactivate-button';

const CHANNEL_LABELS: Record<string, string> = {
  AIR: 'Aéroport', SEA: 'Port maritime', LAND: 'Voie terrestre', RAIL: 'Voie ferrée',
};

export default async function UsersPage() {
  const token = await getToken();
  if (!token) redirect('/login');

  const [users, roles] = await Promise.all([
    getUsers(token).catch(() => []),
    getRoles(token).catch(() => []),
  ]);

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Utilisateurs</h1>
        <p className="text-slate-500 text-sm mt-0.5">{users.length} utilisateur(s) enregistré(s)</p>
      </div>

      <UserForm roles={roles} />

      {users.length > 0 && (
        <div className="bg-white rounded-md shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-100 bg-slate-50">
              <tr>
                <th className="text-left px-6 py-3 font-medium text-slate-500">Nom</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Email</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Rôle</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Canal</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Statut</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody>
              {users.map((u: {
                id: string; fullName: string; email: string; phone: string;
                status: string; channel: string | null;
                role: { id: string; name: string };
              }) => (
                <tr key={u.id} className="border-b border-slate-50 hover:bg-slate-50">
                  <td className="px-6 py-3">
                    <p className="font-medium text-slate-900">{u.fullName}</p>
                    <p className="text-xs text-slate-400">{u.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{u.email}</td>
                  <td className="px-4 py-3 text-slate-600">{u.role?.name ?? '—'}</td>
                  <td className="px-4 py-3 text-slate-500">
                    {u.channel ? (CHANNEL_LABELS[u.channel] ?? u.channel) : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium border ${
                      u.status === 'ACTIVE'
                        ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                        : 'text-slate-500 bg-slate-50 border-slate-200'
                    }`}>
                      {u.status === 'ACTIVE' ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right">
                    {u.status === 'ACTIVE' && (
                      <DeactivateButton userId={u.id} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
