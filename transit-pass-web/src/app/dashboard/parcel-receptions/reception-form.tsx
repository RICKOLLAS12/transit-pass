'use client';

import { useActionState } from 'react';
import { Loader2, Plus } from 'lucide-react';
import { createReceptionAction } from './actions';

const CHANNELS = [
  { value: 'AIR',  label: 'Aéroport' },
  { value: 'SEA',  label: 'Port maritime' },
  { value: 'LAND', label: 'Voie terrestre' },
  { value: 'RAIL', label: 'Voie ferrée' },
];

const inputClass = 'w-full border border-slate-200 rounded px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent';
const selectClass = 'w-full border border-slate-200 rounded px-3 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent';

export function ReceptionForm() {
  const [state, formAction, isPending] = useActionState(createReceptionAction, null);

  return (
    <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6">
      <h2 className="font-semibold text-slate-900 mb-5 flex items-center gap-2">
        <Plus className="w-4 h-4" />
        Enregistrer un colis
      </h2>

      <form action={formAction} className="space-y-4">
        {state?.error && (
          <div className="bg-red-50 border border-red-200 rounded px-4 py-3 text-sm text-red-700">
            {state.error}
          </div>
        )}
        {state?.success && (
          <div className="bg-emerald-50 border border-emerald-200 rounded px-4 py-3 text-sm text-emerald-700">
            Colis enregistré avec succès.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Numéro de tracking *</label>
            <input name="trackingNumber" required placeholder="RB123456789CN" className={inputClass} />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Canal d'entrée *</label>
            <select name="entryChannel" required className={selectClass} defaultValue="">
              <option value="" disabled>Sélectionner...</option>
              {CHANNELS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Pays d'origine *</label>
            <input name="countryOfOrigin" required placeholder="CN, FR, AE..." className={inputClass} />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nom expéditeur</label>
            <input name="senderName" placeholder="Shenzhen Electronics Ltd" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Ville expéditeur</label>
            <input name="senderCity" placeholder="Shenzhen" className={inputClass} />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nom destinataire</label>
            <input name="recipientName" placeholder="Jean Mbemba" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Ville destinataire</label>
            <input name="recipientCity" placeholder="Brazzaville" className={inputClass} />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Emplacement (entrepôt)</label>
            <input name="warehouse" placeholder="Zone B - Étagère 3" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
            <input name="notes" placeholder="Colis en bon état..." className={inputClass} />
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-700 disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded transition-colors text-sm"
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
          {isPending ? 'Enregistrement...' : 'Enregistrer le colis'}
        </button>
      </form>
    </div>
  );
}
