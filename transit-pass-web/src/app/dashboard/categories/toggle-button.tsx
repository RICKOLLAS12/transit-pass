'use client';

import { useTransition } from 'react';
import { Power } from 'lucide-react';
import { toggleCategoryAction } from './actions';

export function ToggleCategoryButton({ id, isActive }: Readonly<{ id: string; isActive: boolean }>) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      disabled={isPending}
      onClick={() => startTransition(() => toggleCategoryAction(id))}
      title={isActive ? 'Désactiver' : 'Activer'}
      className={`p-1.5 rounded transition-colors disabled:opacity-40 ${
        isActive
          ? 'text-emerald-600 hover:bg-emerald-50'
          : 'text-slate-400 hover:bg-slate-100 hover:text-emerald-600'
      }`}
    >
      <Power className="w-4 h-4" />
    </button>
  );
}
