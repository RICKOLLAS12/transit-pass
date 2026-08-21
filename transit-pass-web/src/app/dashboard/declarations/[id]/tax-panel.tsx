'use client';

import { useActionState, useTransition } from 'react';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import { addTaxAction, deleteTaxAction, examineAction } from './actions';

interface TaxRule {
  id: string;
  name: string;
  taxType: string;
  calculationMode: string;
  rate: number | null;
  fixedAmount: number | null;
}

interface Tax {
  id: string;
  name: string;
  taxType: string;
  amount: string | number;
}

interface TaxPanelProps {
  declarationId: string;
  taxes: Tax[];
  rules: TaxRule[];
  canModify: boolean;
  totalAmount: string | number | null;
}

export function TaxPanel({ declarationId, taxes, rules, canModify, totalAmount }: TaxPanelProps) {
  const addWithId = addTaxAction.bind(null, declarationId);
  const [addState, addFormAction, addPending] = useActionState(addWithId, null);
  const [examPending, startExamTransition] = useTransition();

  function handleExamine() {
    startExamTransition(async () => {
      await examineAction(declarationId);
    });
  }

  return (
    <div className="space-y-6">
      {/* Tax list */}
      <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6">
        <h2 className="font-semibold text-slate-900 mb-4">Taxes et frais</h2>
        {taxes.length === 0 ? (
          <p className="text-sm text-slate-400">Aucune taxe ajoutée.</p>
        ) : (
          <div className="space-y-2">
            {taxes.map((tax) => (
              <TaxRow
                key={tax.id}
                tax={tax}
                declarationId={declarationId}
                canDelete={canModify}
              />
            ))}
          </div>
        )}
        {totalAmount && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between font-bold text-slate-900">
            <span>Total</span>
            <span className="font-bold text-slate-900">{Number(totalAmount).toLocaleString('fr-FR')} XAF</span>
          </div>
        )}
      </div>

      {/* Add tax form */}
      {canModify && (
        <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6">
          <h2 className="font-semibold text-slate-900 mb-4">Ajouter une taxe</h2>
          <form action={addFormAction} className="space-y-4">
            {addState?.error && (
              <div className="bg-red-50 border border-red-200 rounded px-4 py-3 text-sm text-red-700">
                {addState.error}
              </div>
            )}
            {addState?.success && (
              <div className="bg-emerald-50 border border-emerald-200 rounded px-4 py-3 text-sm text-emerald-700">
                Taxe ajoutée avec succès.
              </div>
            )}

            {rules.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Règle de taxation (optionnel)
                </label>
                <select
                  name="ruleId"
                  className="w-full border border-slate-200 rounded px-3 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                  defaultValue=""
                >
                  <option value="">— Saisie manuelle —</option>
                  {rules.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} ({r.calculationMode === 'FIXED'
                        ? `${Number(r.fixedAmount).toLocaleString('fr-FR')} XAF`
                        : `${r.rate}%`})
                    </option>
                  ))}
                </select>
                <p className="text-xs text-slate-400 mt-1">Si une règle est choisie, les champs ci-dessous sont ignorés.</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Libellé</label>
                <input
                  name="name"
                  type="text"
                  placeholder="Droits de douane"
                  className="w-full border border-slate-200 rounded px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Montant (XAF)</label>
                <input
                  name="amount"
                  type="number"
                  min="0"
                  placeholder="5000"
                  className="w-full border border-slate-200 rounded px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={addPending}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 disabled:opacity-50 text-white text-sm font-medium px-5 py-2.5 rounded transition-colors"
            >
              {addPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              Ajouter la taxe
            </button>
          </form>
        </div>
      )}

      {/* Examine button */}
      {canModify && (
        <div className="bg-slate-50 border border-slate-200 rounded-md p-6 text-center">
          <p className="text-sm text-slate-700 mb-4">
            Une fois toutes les taxes ajoutées, finalisez l&apos;examen pour notifier le déclarant du montant dû.
          </p>
          <button
            onClick={handleExamine}
            disabled={examPending}
            className="flex items-center gap-2 mx-auto bg-slate-900 hover:bg-slate-700 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded transition-colors"
          >
            {examPending && <Loader2 className="w-4 h-4 animate-spin" />}
            Finaliser l&apos;examen
          </button>
        </div>
      )}
    </div>
  );
}

function TaxRow({ tax, declarationId, canDelete }: { tax: Tax; declarationId: string; canDelete: boolean }) {
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      await deleteTaxAction(tax.id, declarationId);
    });
  }

  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-900">{tax.name}</p>
        <p className="text-xs text-slate-400 uppercase">{tax.taxType}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="font-semibold text-slate-900 text-sm">
          {Number(tax.amount).toLocaleString('fr-FR')} XAF
        </span>
        {canDelete && (
          <button
            onClick={handleDelete}
            disabled={pending}
            className="text-slate-400 hover:text-red-500 transition-colors disabled:opacity-50"
            title="Supprimer"
          >
            {pending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
          </button>
        )}
      </div>
    </div>
  );
}
