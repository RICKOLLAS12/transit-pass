'use client';

import { useActionState, useState } from 'react';
import { Loader2, Plus } from 'lucide-react';
import { createRuleAction } from './actions';
import { Category } from '@/lib/api';

const TAX_TYPES = ['SIM', 'CUSTOMS', 'VAT', 'PORT', 'AIRPORT', 'PENALTY', 'CUSTOM'];
const inputClass = 'w-full border border-slate-200 rounded px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent';
const selectClass = 'w-full border border-slate-200 rounded px-3 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent';

function groupCategories(categories: Category[]) {
  const map = new Map<string, Category[]>();
  for (const cat of categories) {
    if (!map.has(cat.group)) map.set(cat.group, []);
    map.get(cat.group)!.push(cat);
  }
  return Array.from(map.entries()).map(([group, items]) => ({ group, items }));
}

export function RuleForm({ categories }: Readonly<{ categories: Category[] }>) {
  const grouped = groupCategories(categories);
  const [state, formAction, isPending] = useActionState(createRuleAction, null);
  const [mode, setMode] = useState('FIXED');

  return (
    <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6">
      <h2 className="font-semibold text-slate-900 mb-5 flex items-center gap-2">
        <Plus className="w-4 h-4" />
        Créer une règle de taxe
      </h2>

      <form action={formAction} className="space-y-4">
        {state?.error && (
          <div className="bg-red-50 border border-red-200 rounded px-4 py-3 text-sm text-red-700">{state.error}</div>
        )}
        {state?.success && (
          <div className="bg-emerald-50 border border-emerald-200 rounded px-4 py-3 text-sm text-emerald-700">Règle créée avec succès.</div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Nom *</label>
            <input name="name" required placeholder="Taxe SIM forfait" className={inputClass} />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <input name="description" placeholder="Description optionnelle..." className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Type de taxe *</label>
            <select name="taxType" required className={selectClass} defaultValue="">
              <option value="" disabled>Sélectionner...</option>
              {TAX_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Mode de calcul *</label>
            <select name="calculationMode" required className={selectClass} value={mode} onChange={e => setMode(e.target.value)}>
              <option value="FIXED">Montant fixe (XAF)</option>
              <option value="PERCENTAGE">Pourcentage (%)</option>
            </select>
          </div>

          {mode === 'FIXED' ? (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Montant fixe (XAF) *</label>
              <input name="fixedAmount" type="number" min="0" required placeholder="5000" className={inputClass} />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Taux (%) *</label>
              <input name="rate" type="number" min="0" max="100" step="0.01" required placeholder="15" className={inputClass} />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Portée *</label>
            <select name="scope" required className={selectClass} defaultValue="per_item">
              <option value="per_item">Par article (per_item)</option>
              <option value="per_declaration">Par déclaration (per_declaration)</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-2">Catégories applicables</label>
            <div className="border border-slate-200 rounded p-3 space-y-3">
              {grouped.map(group => (
                <div key={group.group}>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">{group.group}</p>
                  <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                    {group.items.map(item => (
                      <label key={item.value} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                        <input type="checkbox" name="categories" value={item.value} className="w-4 h-4 text-emerald-600 rounded" />
                        {item.label}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-1">Laissez tout décoché pour toutes les catégories</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Canaux d'entrée</label>
            <div className="border border-slate-200 rounded px-3 py-2.5 flex flex-wrap gap-x-5 gap-y-2">
              {['AIR', 'SEA', 'LAND', 'RAIL'].map(ch => (
                <label key={ch} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input type="checkbox" name="entryChannels" value={ch} className="w-4 h-4 rounded" />
                  {ch}
                </label>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-1">Laissez tout décoché pour tous les canaux</p>
          </div>

          <div className="flex items-center gap-3 pt-5">
            <input name="requiresImei" id="requiresImei" type="checkbox" className="w-4 h-4 text-emerald-600" />
            <label htmlFor="requiresImei" className="text-sm font-medium text-slate-700">Exiger un IMEI</label>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Valeur min (USD)</label>
            <input name="minValue" type="number" min="0" placeholder="0" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Valeur max (USD)</label>
            <input name="maxValue" type="number" min="0" placeholder="10000" className={inputClass} />
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-700 disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded transition-colors text-sm"
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
          {isPending ? 'Création...' : 'Créer la règle'}
        </button>
      </form>
    </div>
  );
}
