'use client';

import { useActionState } from 'react';
import { Loader2, ShieldPlus } from 'lucide-react';
import { createRoleAction } from './actions';

interface Permission {
  id: string;
  name: string;
}

const inputClass =
  'w-full border border-slate-200 rounded px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent';

function groupPermissions(permissions: Permission[]): Record<string, Permission[]> {
  return permissions.reduce<Record<string, Permission[]>>((acc, perm) => {
    const domain = perm.name.split(':')[0];
    if (!acc[domain]) acc[domain] = [];
    acc[domain].push(perm);
    return acc;
  }, {});
}

const DOMAIN_LABELS: Record<string, string> = {
  declarations: 'Déclarations',
  taxes: 'Taxes',
  fees: 'Frais',
  'tax-rules': 'Règles de taxe',
  payments: 'Paiements',
  invoices: 'Factures',
  documents: 'Documents',
  users: 'Utilisateurs',
  'parcel-receptions': 'Réceptions de colis',
  'event-history': 'Historique des événements',
};

export function RoleForm({ permissions }: Readonly<{ permissions: Permission[] }>) {
  const [state, formAction, isPending] = useActionState(createRoleAction, null);
  const grouped = groupPermissions(permissions);

  return (
    <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6">
      <h2 className="font-semibold text-slate-900 mb-5 flex items-center gap-2">
        <ShieldPlus className="w-4 h-4" />
        Créer un rôle
      </h2>

      <form action={formAction} className="space-y-5">
        {state?.error && (
          <div className="bg-red-50 border border-red-200 rounded px-4 py-3 text-sm text-red-700">
            {state.error}
          </div>
        )}
        {state?.success && (
          <div className="bg-emerald-50 border border-emerald-200 rounded px-4 py-3 text-sm text-emerald-700">
            Rôle créé avec succès.
          </div>
        )}

        <div className="max-w-xs">
          <label className="block text-sm font-medium text-slate-700 mb-1">Nom du rôle *</label>
          <input
            name="name"
            required
            placeholder="ex: AGENT_DOUANE"
            className={inputClass}
          />
        </div>

        <div>
          <p className="text-sm font-medium text-slate-700 mb-3">Permissions</p>
          <div className="space-y-4">
            {Object.entries(grouped).map(([domain, perms]) => (
              <div key={domain}>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  {DOMAIN_LABELS[domain] ?? domain}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                  {perms.map((perm) => (
                    <label key={perm.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        name="permissionIds"
                        value={perm.id}
                        className="rounded border-slate-300 text-emerald-600 focus:ring-slate-900"
                      />
                      <span className="text-sm text-slate-700">{perm.name.split(':')[1]}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-700 disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded transition-colors text-sm"
        >
          {isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <ShieldPlus className="w-4 h-4" />
          )}
          {isPending ? 'Création...' : 'Créer le rôle'}
        </button>
      </form>
    </div>
  );
}
