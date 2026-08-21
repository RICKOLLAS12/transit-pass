import { redirect } from 'next/navigation';
import { CheckCircle, XCircle } from 'lucide-react';
import { getToken } from '@/lib/auth';
import { getTaxRules, getCategories } from '@/lib/api';
import { RuleForm } from './rule-form';
import { DeactivateRuleButton } from './deactivate-rule-button';
import { ActivateRuleButton } from './activate-rule-button';

const MODE_LABELS: Record<string, string> = {
  FIXED: 'Fixe', PERCENTAGE: 'Pourcentage',
};

export default async function TaxRulesPage() {
  const token = await getToken();
  if (!token) redirect('/login');

  const [rules, categories] = await Promise.all([
    getTaxRules(token, false).catch(() => []) as Promise<Array<{
      id: string; name: string; description: string | null;
      taxType: string; calculationMode: string;
      fixedAmount: string | number | null; rate: string | number | null;
      isActive: boolean; conditions: Record<string, unknown> | null;
    }>>,
    getCategories().catch(() => []),
  ]);

  const active = rules.filter(r => r.isActive);

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Règles de taxation</h1>
        <p className="text-slate-500 text-sm mt-0.5">
          {active.length} règle(s) active(s) — appliquées automatiquement aux déclarations VOYAGEUR
        </p>
      </div>

      <RuleForm categories={categories} />

      {rules.length > 0 && (
        <div className="bg-white rounded-md shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-100 bg-slate-50">
              <tr>
                <th className="text-left px-6 py-3 font-medium text-slate-500">Règle</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Type</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Calcul</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Montant / Taux</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Conditions</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Statut</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody>
              {rules.map((r) => {
                const cond = r.conditions as { scope?: string; categories?: string[]; requiresImei?: boolean; entryChannels?: string[] } | null;
                return (
                  <tr key={r.id} className={`border-b border-slate-50 hover:bg-slate-50 ${!r.isActive ? 'opacity-50' : ''}`}>
                    <td className="px-6 py-3">
                      <p className="font-medium text-slate-900">{r.name}</p>
                      {r.description && <p className="text-xs text-slate-400">{r.description}</p>}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{r.taxType}</td>
                    <td className="px-4 py-3 text-slate-500">{MODE_LABELS[r.calculationMode] ?? r.calculationMode}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {r.calculationMode === 'FIXED'
                        ? `${Number(r.fixedAmount).toLocaleString('fr-FR')} XAF`
                        : `${r.rate} %`}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 max-w-xs">
                      <div className="space-y-0.5">
                        <p>Portée : <span className="font-medium">{cond?.scope ?? '—'}</span></p>
                        {(r as any).categories?.length > 0 && (
                          <p>Catégories : {(r as any).categories.map((c: any) => c.category.label).join(', ')}</p>
                        )}
                        {(cond?.entryChannels as string[] | undefined)?.length && <p>Canaux : {(cond!.entryChannels as string[]).join(', ')}</p>}
                        {cond?.requiresImei && <p className="text-emerald-700">IMEI requis</p>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${
                        r.isActive
                          ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                          : 'text-slate-500 bg-slate-50 border-slate-200'
                      }`}>
                        {r.isActive
                          ? <><CheckCircle className="w-3 h-3" /> Active</>
                          : <><XCircle className="w-3 h-3" /> Inactive</>}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-right">
                      {r.isActive
                        ? <DeactivateRuleButton ruleId={r.id} />
                        : <ActivateRuleButton ruleId={r.id} />}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
