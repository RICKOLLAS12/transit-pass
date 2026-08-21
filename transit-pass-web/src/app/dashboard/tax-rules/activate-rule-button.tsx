'use client';

import { useTransition } from 'react';
import { Loader2, Power } from 'lucide-react';
import { activateRuleAction } from './actions';

export function ActivateRuleButton({ ruleId }: Readonly<{ ruleId: string }>) {
  const [pending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      await activateRuleAction(ruleId);
    });
  }

  return (
    <button
      onClick={handleClick}
      disabled={pending}
      className="flex items-center gap-1.5 text-slate-400 hover:text-emerald-600 text-xs transition-colors disabled:opacity-50"
      title="Activer"
    >
      {pending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Power className="w-3.5 h-3.5" />}
      Activer
    </button>
  );
}
