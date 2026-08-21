'use client';

import { useActionState } from 'react';
import { Loader2, UserPlus } from 'lucide-react';
import { createUserAction } from './actions';

const CHANNELS = [
  { value: '', label: 'Aucun (Admin)' },
  { value: 'AIR',  label: 'Aéroport' },
  { value: 'SEA',  label: 'Port maritime' },
  { value: 'LAND', label: 'Voie terrestre' },
  { value: 'RAIL', label: 'Voie ferrée' },
];

interface Role { id: string; name: string }

const inputClass = 'w-full border border-slate-200 rounded px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent';
const selectClass = 'w-full border border-slate-200 rounded px-3 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent';

export function UserForm({ roles }: Readonly<{ roles: Role[] }>) {
  const [state, formAction, isPending] = useActionState(createUserAction, null);

  return (
    <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6">
      <h2 className="font-semibold text-slate-900 mb-5 flex items-center gap-2">
        <UserPlus className="w-4 h-4" />
        Créer un utilisateur
      </h2>

      <form action={formAction} className="space-y-4">
        {state?.error && (
          <div className="bg-red-50 border border-red-200 rounded px-4 py-3 text-sm text-red-700">{state.error}</div>
        )}
        {state?.success && (
          <div className="bg-emerald-50 border border-emerald-200 rounded px-4 py-3 text-sm text-emerald-700">Utilisateur créé avec succès.</div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet *</label>
            <input name="fullName" required placeholder="Jean Mbemba" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
            <input name="email" type="email" required placeholder="jean@transitpass.cg" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone *</label>
            <input name="phone" required placeholder="+242064000000" type="tel" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Mot de passe *</label>
            <input name="password" type="password" required minLength={8} placeholder="Min. 8 caractères" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Rôle *</label>
            <select name="roleId" required className={selectClass} defaultValue="">
              <option value="" disabled>Sélectionner un rôle...</option>
              {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Canal assigné</label>
            <select name="channel" className={selectClass} defaultValue="">
              {CHANNELS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-700 disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded transition-colors text-sm"
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
          {isPending ? 'Création...' : 'Créer l\'utilisateur'}
        </button>
      </form>
    </div>
  );
}
