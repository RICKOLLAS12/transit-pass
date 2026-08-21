'use client';

import { useTransition } from 'react';
import { Loader2, PowerOff } from 'lucide-react';
import { deactivateRuleAction } from './actions';

export function DeactivateRuleButton({ ruleId }: Readonly<{ ruleId: string }>) {
  const [pending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm('Désactiver cette règle ? Elle ne sera plus appliquée aux nouvelles déclarations.')) return;
    startTransition(async () => {
      await deactivateRuleAction(ruleId);
    });
  }

  return (
    <button
      onClick={handleClick}
      disabled={pending}
      className="flex items-center gap-1.5 text-slate-400 hover:text-red-500 text-xs transition-colors disabled:opacity-50"
      title="Désactiver"
    >
      {pending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <PowerOff className="w-3.5 h-3.5" />}
      Désactiver
    </button>
  );
}
