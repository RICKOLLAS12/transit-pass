import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getToken } from '@/lib/auth';
import { getDashboard } from '@/lib/api';
import { TrendingUp, FileText, PackageSearch, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const STATUS_LABELS: Record<string, string> = {
  submitted: 'Soumises',
  awaitingParcel: 'En attente colis',
  underExamination: 'En examen',
  pendingPayment: 'Paiement dû',
  paid: 'Payées',
  closed: 'Clôturées',
};

const CHANNEL_LABELS: Record<string, string> = {
  AIR: 'Aéroport',
  SEA: 'Port maritime',
  LAND: 'Voie terrestre',
  RAIL: 'Voie ferrée',
  ALL: 'Tous canaux',
};

const TYPE_LABELS: Record<string, string> = {
  VOYAGEUR: 'Voyageur',
  COLIS: 'Colis',
  COMMERCIAL: 'Commercial',
};

const STATUS_COLORS: Record<string, string> = {
  SUBMITTED: 'text-blue-600 bg-blue-50 border-blue-200',
  AWAITING_PARCEL: 'text-amber-600 bg-amber-50 border-amber-200',
  UNDER_EXAMINATION: 'text-purple-600 bg-purple-50 border-purple-200',
  PENDING_PAYMENT: 'text-orange-600 bg-orange-50 border-orange-200',
  PAID: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  CLOSED: 'text-slate-600 bg-slate-50 border-slate-200',
};

const STATUS_DISPLAY: Record<string, string> = {
  SUBMITTED: 'Soumise',
  AWAITING_PARCEL: 'Att. colis',
  UNDER_EXAMINATION: 'En examen',
  PENDING_PAYMENT: 'Paiement dû',
  PAID: 'Payée',
  CLOSED: 'Clôturée',
};

export default async function DashboardPage() {
  const token = await getToken();
  if (!token) redirect('/login');

  const data = await getDashboard(token).catch(() => null);
  if (!data) return <div className="p-8 text-slate-500">Impossible de charger le tableau de bord.</div>;

  const { declarations, revenue, parcels, recentDeclarations, recentReceptions, channel } = data;

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tableau de bord</h1>
          <p className="text-slate-500 text-sm mt-0.5">Canal : {CHANNEL_LABELS[channel] ?? channel}</p>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Total déclarations"
          value={declarations.byStatus.total}
          icon={<FileText className="w-5 h-5 text-slate-500" />}
          bg="bg-slate-100"
        />
        <KpiCard
          label="En examen"
          value={declarations.byStatus.underExamination}
          icon={<Clock className="w-5 h-5 text-slate-500" />}
          bg="bg-slate-100"
        />
        <KpiCard
          label="Paiement dû"
          value={declarations.byStatus.pendingPayment}
          icon={<AlertCircle className="w-5 h-5 text-slate-500" />}
          bg="bg-slate-100"
        />
        <KpiCard
          label="Recettes XAF"
          value={Number(revenue.total).toLocaleString('fr-FR')}
          icon={<TrendingUp className="w-5 h-5 text-slate-500" />}
          bg="bg-slate-100"
        />
      </div>

      {/* Status breakdown + type breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6">
          <h2 className="font-semibold text-slate-900 mb-4">Par statut</h2>
          <div className="space-y-2">
            {Object.entries(declarations.byStatus)
              .filter(([key]) => key !== 'total')
              .map(([key, count]) => (
                <div key={key} className="flex items-center justify-between py-1">
                  <span className="text-sm text-slate-600">{STATUS_LABELS[key] ?? key}</span>
                  <span className="font-semibold text-slate-900 text-sm">{count as number}</span>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6">
          <h2 className="font-semibold text-slate-900 mb-4">Par type</h2>
          <div className="space-y-2">
            {Object.entries(declarations.byType).map(([key, count]) => (
              <div key={key} className="flex items-center justify-between py-1">
                <span className="text-sm text-slate-600">{TYPE_LABELS[key] ?? key}</span>
                <span className="font-semibold text-slate-900 text-sm">{count as number}</span>
              </div>
            ))}
          </div>
          {parcels.unmatched > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-sm text-amber-700">
              <PackageSearch className="w-4 h-4" />
              {parcels.unmatched} colis non appariés
            </div>
          )}
        </div>
      </div>

      {/* Recent declarations */}
      {recentDeclarations.length > 0 && (
        <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Déclarations récentes</h2>
            <Link href="/dashboard/declarations" className="text-sm text-emerald-600 hover:underline">
              Voir tout →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left py-2 pr-4 font-medium text-slate-500">Numéro</th>
                  <th className="text-left py-2 pr-4 font-medium text-slate-500">Déclarant</th>
                  <th className="text-left py-2 pr-4 font-medium text-slate-500">Type</th>
                  <th className="text-left py-2 pr-4 font-medium text-slate-500">Statut</th>
                  <th className="text-right py-2 font-medium text-slate-500">Montant</th>
                </tr>
              </thead>
              <tbody>
                {recentDeclarations.map((d: {
                  id: string; declarationNumber: string; declarantName: string;
                  type: string; status: string; totalAmount: string | number | null; createdAt: string;
                }) => (
                  <tr key={d.id} className="border-b border-slate-50 hover:bg-slate-50">
                    <td className="py-2.5 pr-4">
                      <Link
                        href={`/dashboard/declarations/${d.id}`}
                        className="font-mono text-emerald-700 hover:underline text-xs"
                      >
                        {d.declarationNumber}
                      </Link>
                    </td>
                    <td className="py-2.5 pr-4 text-slate-900">{d.declarantName}</td>
                    <td className="py-2.5 pr-4 text-slate-500">{TYPE_LABELS[d.type] ?? d.type}</td>
                    <td className="py-2.5 pr-4">
                      <span className={`inline-flex px-2 py-0.5 rounded-full border text-xs font-medium ${STATUS_COLORS[d.status] ?? ''}`}>
                        {STATUS_DISPLAY[d.status] ?? d.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-right text-slate-900">
                      {d.totalAmount ? `${Number(d.totalAmount).toLocaleString('fr-FR')} XAF` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Recent receptions */}
      {recentReceptions.length > 0 && (
        <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Réceptions récentes</h2>
            <Link href="/dashboard/parcel-receptions" className="text-sm text-emerald-600 hover:underline">
              Voir tout →
            </Link>
          </div>
          <div className="space-y-3">
            {recentReceptions.map((r: {
              id: string; trackingNumber: string; senderName: string | null;
              recipientName: string | null; entryChannel: string; declarationId: string | null; createdAt: string;
            }) => (
              <div key={r.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-900 font-mono">{r.trackingNumber}</p>
                  <p className="text-xs text-slate-500">{r.senderName ?? '—'} → {r.recipientName ?? '—'}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">{CHANNEL_LABELS[r.entryChannel] ?? r.entryChannel}</p>
                  {r.declarationId ? (
                    <span className="text-xs text-emerald-600 flex items-center gap-1 justify-end">
                      <CheckCircle className="w-3 h-3" /> Appariée
                    </span>
                  ) : (
                    <span className="text-xs text-amber-600">Non appariée</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function KpiCard({ label, value, icon, bg }: {
  label: string; value: number | string; icon: React.ReactNode; bg: string;
}) {
  return (
    <div className="bg-white rounded-md shadow-sm border border-slate-100 p-5 flex items-center gap-4">
      <div className={`w-11 h-11 rounded flex items-center justify-center ${bg} shrink-0`}>
        {icon}
      </div>
      <div>
        <p className="text-xs text-slate-500 font-medium">{label}</p>
        <p className="text-xl font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}
