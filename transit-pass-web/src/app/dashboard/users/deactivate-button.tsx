'use client';

import { useTransition } from 'react';
import { Loader2, UserX } from 'lucide-react';
import { deactivateUserAction } from './actions';

export function DeactivateButton({ userId }: Readonly<{ userId: string }>) {
  const [pending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm('Désactiver cet utilisateur ?')) return;
    startTransition(async () => {
      await deactivateUserAction(userId);
    });
  }

  return (
    <button
      onClick={handleClick}
      disabled={pending}
      className="flex items-center gap-1.5 text-slate-400 hover:text-red-500 text-xs transition-colors disabled:opacity-50"
      title="Désactiver"
    >
      {pending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <UserX className="w-3.5 h-3.5" />}
      Désactiver
    </button>
  );
}
