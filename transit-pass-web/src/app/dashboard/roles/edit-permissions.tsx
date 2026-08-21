'use client';

import { useState, useTransition } from 'react';
import { ChevronDown, ChevronUp, Loader2, Save } from 'lucide-react';
import { updateRolePermissionsAction } from './actions';

interface Permission {
  id: string;
  name: string;
}

interface Role {
  id: string;
  name: string;
  rolePermissions: { permission: Permission }[];
  _count: { users: number };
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

function groupPermissions(permissions: Permission[]): Record<string, Permission[]> {
  return permissions.reduce<Record<string, Permission[]>>((acc, perm) => {
    const domain = perm.name.split(':')[0];
    if (!acc[domain]) acc[domain] = [];
    acc[domain].push(perm);
    return acc;
  }, {});
}

function EditPanel({
  role,
  allPermissions,
  onClose,
}: {
  role: Role;
  allPermissions: Permission[];
  onClose: () => void;
}) {
  const currentIds = new Set(role.rolePermissions.map((rp) => rp.permission.id));
  const [selected, setSelected] = useState<Set<string>>(currentIds);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const grouped = groupPermissions(allPermissions);

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleSubmit() {
    setError(null);
    setSuccess(false);
    startTransition(async () => {
      const result = await updateRolePermissionsAction(role.id, [...selected]);
      if (result?.error) {
        setError(result.error);
      } else {
        setSuccess(true);
        setTimeout(() => onClose(), 800);
      }
    });
  }

  return (
    <div className="mt-4 border-t border-slate-100 pt-4 space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {success && (
        <div className="bg-emerald-50 border border-emerald-200 rounded px-4 py-3 text-sm text-emerald-700">
          Permissions mises à jour.
        </div>
      )}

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
                    checked={selected.has(perm.id)}
                    onChange={() => toggle(perm.id)}
                    className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span className="text-sm text-slate-700">{perm.name.split(':')[1] ?? perm.name}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isPending}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-700 disabled:opacity-50 text-white font-semibold px-4 py-2 rounded transition-colors text-sm"
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {isPending ? 'Enregistrement...' : 'Enregistrer'}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded text-sm text-slate-500 hover:bg-slate-100 transition-colors"
        >
          Annuler
        </button>
      </div>
    </div>
  );
}

function RoleRow({
  role,
  allPermissions,
}: {
  role: Role;
  allPermissions: Permission[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-semibold text-slate-900 text-sm">{role.name}</span>
            <span className="text-xs text-slate-400">{role._count.users} utilisateur(s)</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {role.rolePermissions.length === 0 ? (
              <span className="text-xs text-slate-400 italic">Aucune permission</span>
            ) : (
              role.rolePermissions.map((rp) => (
                <span
                  key={rp.permission.id}
                  className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded"
                >
                  {rp.permission.name}
                </span>
              ))
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900 font-medium shrink-0 transition-colors"
        >
          {open ? (
            <>
              <ChevronUp className="w-4 h-4" />
              Fermer
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              Modifier permissions
            </>
          )}
        </button>
      </div>

      {open && (
        <EditPanel
          role={role}
          allPermissions={allPermissions}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}

export function EditPermissionsList({
  roles,
  allPermissions,
}: Readonly<{
  roles: Role[];
  allPermissions: Permission[];
}>) {
  return (
    <div className="bg-white rounded-md shadow-sm border border-slate-100 divide-y divide-slate-100 overflow-hidden">
      {roles.map((role) => (
        <RoleRow key={role.id} role={role} allPermissions={allPermissions} />
      ))}
    </div>
  );
}
