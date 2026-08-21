'use client';

import { useTransition } from 'react';
import { Loader2 } from 'lucide-react';
import { updateStatusAction } from './actions';

const TRANSITIONS: Record<string, { label: string; next: string; color: string }[]> = {
  SUBMITTED: [
    { label: 'Mettre en examen', next: 'UNDER_EXAMINATION', color: 'bg-slate-900 hover:bg-slate-700' },
    { label: 'En attente paiement', next: 'PENDING_PAYMENT', color: 'bg-slate-600 hover:bg-slate-700' },
  ],
  AWAITING_PARCEL: [],
  UNDER_EXAMINATION: [
    { label: 'En attente paiement', next: 'PENDING_PAYMENT', color: 'bg-slate-900 hover:bg-slate-700' },
  ],
  PENDING_PAYMENT: [
    { label: 'Marquer comme payée', next: 'PAID', color: 'bg-slate-900 hover:bg-slate-700' },
  ],
  PAID: [
    { label: 'Clôturer', next: 'CLOSED', color: 'bg-slate-500 hover:bg-slate-600' },
  ],
  CLOSED: [],
};

interface StatusPanelProps {
  readonly declarationId: string;
  readonly status: string;
}

export function StatusPanel({ declarationId, status }: StatusPanelProps) {
  const transitions = TRANSITIONS[status] ?? [];
  const [pending, startTransition] = useTransition();

  if (transitions.length === 0) return null;

  function handleTransition(next: string) {
    startTransition(async () => {
      await updateStatusAction(declarationId, next);
    });
  }

  return (
    <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6">
      <h2 className="font-semibold text-slate-900 mb-4">Actions sur le statut</h2>
      <div className="flex flex-wrap gap-3">
        {transitions.map(({ label, next, color }) => (
          <button
            key={next}
            onClick={() => handleTransition(next)}
            disabled={pending}
            className={`flex items-center gap-2 text-white text-sm font-medium px-4 py-2.5 rounded transition-colors disabled:opacity-50 ${color}`}
          >
            {pending && <Loader2 className="w-4 h-4 animate-spin" />}
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
