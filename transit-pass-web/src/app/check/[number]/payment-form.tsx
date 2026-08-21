'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, AlertCircle, Smartphone } from 'lucide-react';
import Image from 'next/image';
import { initiatePayment } from '@/lib/api';

const OPERATORS = [
  {
    value: 'MTN',
    label: 'MTN Mobile Money',
    logo: '/Mtn-logo-svg.svg',
    color: 'border-slate-200 bg-white hover:border-slate-300',
    activeColor: 'border-slate-900 bg-white ring-2 ring-slate-900',
  },
  {
    value: 'AIRTEL',
    label: 'Airtel Money',
    logo: '/Airtel_logo-01.png',
    color: 'border-slate-200 bg-white hover:border-slate-300',
    activeColor: 'border-slate-900 bg-white ring-2 ring-slate-900',
  },
];

export function PaymentForm({
  declarationId,
  totalAmount,
  defaultPhone,
}: Readonly<{
  declarationId: string;
  totalAmount: number;
  defaultPhone: string;
}>) {
  const [operator, setOperator] = useState('MTN');
  const [phone, setPhone] = useState(defaultPhone);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await initiatePayment(declarationId, { method: 'MOBILE_MONEY', phone, operator });
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du paiement');
      setLoading(false);
    }
  }

  return (
    <div className="border border-slate-200 rounded-xl p-6 space-y-5">
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3 mb-4">Paiement requis</h2>
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-slate-500 shrink-0" />
          <p className="text-sm text-slate-600">
            Montant dû :{' '}
            <span className="font-bold text-slate-900 text-base">
              {totalAmount.toLocaleString('fr-CG')} XAF
            </span>
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Operator selection */}
        <div>
          <p className="text-sm font-medium text-slate-700 mb-2">Opérateur Mobile Money</p>
          <div className="grid grid-cols-2 gap-3">
            {OPERATORS.map(op => (
              <button
                key={op.value}
                type="button"
                onClick={() => setOperator(op.value)}
                className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all text-left ${
                  operator === op.value ? op.activeColor : op.color
                }`}
              >
                <Image src={op.logo} alt={op.label} width={32} height={32} className="object-contain shrink-0" />
                <span className="text-sm font-semibold text-slate-800">{op.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Phone number */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            <Smartphone className="inline w-4 h-4 mr-1 -mt-0.5" />
            Numéro Mobile Money
          </label>
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            required
            placeholder="+242064000000"
            className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
          />
          <p className="text-xs text-slate-400 mt-1">
            Vous recevrez une invite de paiement sur ce numéro.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !phone}
          className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-colors"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          {loading ? 'Traitement...' : `Payer ${totalAmount.toLocaleString('fr-CG')} XAF`}
        </button>
      </form>
    </div>
  );
}
