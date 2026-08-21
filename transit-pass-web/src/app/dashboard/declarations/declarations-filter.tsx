'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';
import { Search, X } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: '', label: 'Tous statuts' },
  { value: 'SUBMITTED', label: 'Soumise' },
  { value: 'AWAITING_PARCEL', label: 'En attente du colis' },
  { value: 'UNDER_EXAMINATION', label: 'En cours d\'examen' },
  { value: 'PENDING_PAYMENT', label: 'Paiement dû' },
  { value: 'PAID', label: 'Payée' },
  { value: 'CLOSED', label: 'Clôturée' },
];

const TYPE_OPTIONS = [
  { value: '', label: 'Tous types' },
  { value: 'VOYAGEUR', label: 'Voyageur' },
  { value: 'COLIS', label: 'Colis' },
  { value: 'COMMERCIAL', label: 'Commercial' },
];

const selectClass = 'border border-slate-200 rounded px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent';

export function DeclarationsFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const status = searchParams.get('status') ?? '';
  const type = searchParams.get('type') ?? '';
  const hasFilter = status || type;

  function apply(newStatus: string, newType: string) {
    const params = new URLSearchParams();
    if (newStatus) params.set('status', newStatus);
    if (newType) params.set('type', newType);
    const qs = params.toString();
    startTransition(() => {
      router.push(`/dashboard/declarations${qs ? `?${qs}` : ''}`);
    });
  }

  return (
    <div className="flex flex-wrap gap-3 items-center">
      <select
        value={status}
        onChange={e => apply(e.target.value, type)}
        className={selectClass}
        disabled={isPending}
      >
        {STATUS_OPTIONS.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      <select
        value={type}
        onChange={e => apply(status, e.target.value)}
        className={selectClass}
        disabled={isPending}
      >
        {TYPE_OPTIONS.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      {isPending && (
        <span className="text-xs text-slate-400 flex items-center gap-1">
          <Search className="w-3.5 h-3.5 animate-pulse" />
          Filtrage...
        </span>
      )}

      {hasFilter && !isPending && (
        <button
          onClick={() => apply('', '')}
          className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700"
        >
          <X className="w-3.5 h-3.5" />
          Réinitialiser
        </button>
      )}
    </div>
  );
}
