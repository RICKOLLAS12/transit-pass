import { redirect } from 'next/navigation';
import { getToken } from '@/lib/auth';
import { getAdminCategories, AdminCategory } from '@/lib/api';
import { CategoryForm } from './category-form';
import { ToggleCategoryButton } from './toggle-button';
import { Tag } from 'lucide-react';

function groupByGroup(cats: AdminCategory[]): Record<string, AdminCategory[]> {
  return cats.reduce<Record<string, AdminCategory[]>>((acc, c) => {
    (acc[c.group] ??= []).push(c);
    return acc;
  }, {});
}

export default async function CategoriesPage() {
  const token = await getToken();
  if (!token) redirect('/login');

  const categories = await getAdminCategories(token).catch(() => [] as AdminCategory[]);
  const grouped = groupByGroup(categories);
  const activeCount = categories.filter(c => c.isActive).length;

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Catégories</h1>
        <p className="text-slate-500 text-sm mt-0.5">
          {activeCount} active(s) · {categories.length} au total
        </p>
      </div>

      <CategoryForm />

      <div className="space-y-6">
        {Object.entries(grouped).map(([group, items]) => (
          <div key={group} className="bg-white rounded-md border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
              <Tag className="w-4 h-4 text-slate-400" />
              <span className="text-sm font-semibold text-slate-700">{group}</span>
              <span className="ml-auto text-xs text-slate-400">{items.length} catégorie(s)</span>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-50">
                  <th className="text-left px-6 py-2.5 font-medium text-slate-500 text-xs">Valeur</th>
                  <th className="text-left px-4 py-2.5 font-medium text-slate-500 text-xs">Libellé</th>
                  <th className="text-center px-4 py-2.5 font-medium text-slate-500 text-xs">IMEI</th>
                  <th className="text-center px-4 py-2.5 font-medium text-slate-500 text-xs">Ordre</th>
                  <th className="text-center px-4 py-2.5 font-medium text-slate-500 text-xs">Règles de taxe</th>
                  <th className="text-center px-4 py-2.5 font-medium text-slate-500 text-xs">Statut</th>
                  <th className="px-4 py-2.5" />
                </tr>
              </thead>
              <tbody>
                {items.map(cat => (
                  <tr key={cat.id} className={`border-b border-slate-50 last:border-0 ${!cat.isActive ? 'opacity-50' : ''}`}>
                    <td className="px-6 py-3 font-mono text-xs text-slate-600">{cat.value}</td>
                    <td className="px-4 py-3 text-slate-900">{cat.label}</td>
                    <td className="px-4 py-3 text-center">
                      {cat.hasImei ? (
                        <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">Oui</span>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center text-slate-500">{cat.sortOrder}</td>
                    <td className="px-4 py-3 text-center text-slate-500">{cat._count.taxRules}</td>
                    <td className="px-4 py-3 text-center">
                      {cat.isActive ? (
                        <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">Active</span>
                      ) : (
                        <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-500 border border-slate-200">Inactive</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <ToggleCategoryButton id={cat.id} isActive={cat.isActive} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

        {categories.length === 0 && (
          <div className="bg-white rounded-md border border-slate-100 p-12 text-center text-slate-400">
            Aucune catégorie. Créez-en une ci-dessus.
          </div>
        )}
      </div>
    </div>
  );
}
