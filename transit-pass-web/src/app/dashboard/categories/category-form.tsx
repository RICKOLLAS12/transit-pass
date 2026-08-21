'use client';

import { useActionState, useRef } from 'react';
import { PlusCircle, Loader2 } from 'lucide-react';
import { createCategoryAction } from './actions';

const inputClass =
  'w-full border border-slate-200 rounded px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent';

const SUGGESTED_GROUPS = [
  'Électronique & Téléphonie',
  'Informatique',
  'Électroménager',
  'Vêtements & Accessoires',
  'Alimentation',
  'Autre',
];

export function CategoryForm() {
  const [state, action, isPending] = useActionState(createCategoryAction, null);
  const formRef = useRef<HTMLFormElement>(null);

  if (state?.success && formRef.current) {
    formRef.current.reset();
  }

  return (
    <div className="bg-white rounded-md border border-slate-100 shadow-sm p-6">
      <h2 className="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
        <PlusCircle className="w-4 h-4 text-emerald-600" />
        Nouvelle catégorie
      </h2>

      <form ref={formRef} action={action} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Valeur (identifiant)</label>
            <input name="value" required placeholder="téléphone" className={inputClass} />
            <p className="text-xs text-slate-400 mt-1">Minuscules, sans accents de préférence</p>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Libellé affiché</label>
            <input name="label" required placeholder="Téléphone portable" className={inputClass} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Groupe</label>
            <input
              name="group"
              required
              list="groups-list"
              placeholder="Électronique & Téléphonie"
              className={inputClass}
            />
            <datalist id="groups-list">
              {SUGGESTED_GROUPS.map(g => <option key={g} value={g} />)}
            </datalist>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Ordre d'affichage</label>
            <input name="sortOrder" type="number" min={0} defaultValue={99} className={inputClass} />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-slate-700">Possède un numéro IMEI</label>
          <select name="hasImei" className="border border-slate-200 rounded px-3 py-1.5 text-sm text-slate-700">
            <option value="false">Non</option>
            <option value="true">Oui</option>
          </select>
        </div>

        {state?.error && (
          <div className="bg-red-50 border border-red-200 rounded px-4 py-3 text-sm text-red-700">
            {state.error}
          </div>
        )}
        {state?.success && (
          <div className="bg-emerald-50 border border-emerald-200 rounded px-4 py-3 text-sm text-emerald-700">
            Catégorie créée avec succès.
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-700 disabled:opacity-50 text-white text-sm font-semibold px-4 py-2 rounded transition-colors"
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <PlusCircle className="w-4 h-4" />}
          Créer la catégorie
        </button>
      </form>
    </div>
  );
}
