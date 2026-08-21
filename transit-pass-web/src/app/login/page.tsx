'use client';

import { useActionState } from 'react';
import { ShieldCheck, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { loginAction } from './actions';

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  return (
    <div className="min-h-screen flex">

      {/* Left — background image */}
      <div className="hidden lg:block relative flex-1">
        <Image
          src="/Port-Pointe-Noire.jpg"
          alt="Port de Pointe-Noire"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-slate-900/60" />
        {/* Caption */}
        <div className="absolute bottom-10 left-10 right-10 text-white">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-300 mb-2">
            République du Congo
          </p>
          <p className="text-2xl font-black tracking-tight leading-snug">
            Contrôle douanier<br />numérique
          </p>
          <p className="text-sm text-slate-300 mt-2">
            Port de Pointe-Noire — DGDDI
          </p>
        </div>
      </div>

      {/* Right — login form */}
      <div className="w-full lg:w-[420px] flex items-center justify-center px-8 py-12 bg-white">
        <div className="w-full max-w-sm">

          <div className="mb-10">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-900 rounded-xl mb-5">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">TransitPass</h1>
            <p className="text-slate-500 text-sm mt-1">Espace agent — connexion</p>
          </div>

          <form action={formAction} className="space-y-5">

            {state?.error && (
              <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">
                {state.error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Adresse email
              </label>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="agent@transitpass.cg"
                className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Mot de passe
              </label>
              <input
                name="password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-colors mt-2"
            >
              {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
              {isPending ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>
        </div>
      </div>

    </div>
  );
}
