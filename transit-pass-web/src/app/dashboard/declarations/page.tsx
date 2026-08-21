import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getToken } from '@/lib/auth';
import { getDeclarations } from '@/lib/api';
import { DeclarationsFilter } from './declarations-filter';

const STATUS_COLORS: Record<string, string> = {
  SUBMITTED: 'text-blue-600 bg-blue-50 border-blue-200',
  AWAITING_PARCEL: 'text-amber-600 bg-amber-50 border-amber-200',
  UNDER_EXAMINATION: 'text-purple-600 bg-purple-50 border-purple-200',
  PENDING_PAYMENT: 'text-orange-600 bg-orange-50 border-orange-200',
  PAID: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  CLOSED: 'text-slate-600 bg-slate-50 border-slate-200',
};

const STATUS_LABELS: Record<string, string> = {
  SUBMITTED: 'Soumise',
  AWAITING_PARCEL: 'Att. colis',
  UNDER_EXAMINATION: 'En examen',
  PENDING_PAYMENT: 'Paiement dû',
  PAID: 'Payée',
  CLOSED: 'Clôturée',
};

const TYPE_LABELS: Record<string, string> = {
  VOYAGEUR: 'Voyageur',
  COLIS: 'Colis',
  COMMERCIAL: 'Commercial',
};

const CHANNEL_LABELS: Record<string, string> = {
  AIR: 'Aéroport',
  SEA: 'Port maritime',
  LAND: 'Voie terrestre',
  RAIL: 'Voie ferrée',
};

export default async function DeclarationsPage({
  searchParams,
}: Readonly<{
  searchParams: Promise<{ status?: string; type?: string }>;
}>) {
  const token = await getToken();
  if (!token) redirect('/login');

  const { status, type } = await searchParams;

  const declarations: Array<{
    id: string; declarationNumber: string; declarantName: string; declarantPhone: string;
    type: string; status: string; entryChannel: string; totalAmount: string | number | null;
    createdAt: string;
  }> = await getDeclarations(token, { status, type }).catch(() => []);

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Déclarations</h1>
        <p className="text-slate-500 text-sm mt-0.5">{declarations.length} déclaration(s) trouvée(s)</p>
      </div>

      <DeclarationsFilter />

      {declarations.length === 0 ? (
        <div className="bg-white rounded-md border border-slate-100 p-12 text-center text-slate-400">
          Aucune déclaration trouvée pour ces filtres.
        </div>
      ) : (
        <div className="bg-white rounded-md shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-100 bg-slate-50">
              <tr>
                <th className="text-left px-6 py-3 font-medium text-slate-500">Numéro</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Déclarant</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Type</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Canal</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Statut</th>
                <th className="text-right px-6 py-3 font-medium text-slate-500">Montant</th>
              </tr>
            </thead>
            <tbody>
              {declarations.map((d) => (
                <tr key={d.id} className="border-b border-slate-50 hover:bg-slate-50">
                  <td className="px-6 py-3">
                    <Link
                      href={`/dashboard/declarations/${d.id}`}
                      className="font-mono text-emerald-700 hover:underline text-xs"
                    >
                      {d.declarationNumber}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-slate-900">{d.declarantName}</p>
                    <p className="text-xs text-slate-400">{d.declarantPhone}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{TYPE_LABELS[d.type] ?? d.type}</td>
                  <td className="px-4 py-3 text-slate-500">{CHANNEL_LABELS[d.entryChannel] ?? d.entryChannel}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded-full border text-xs font-medium ${STATUS_COLORS[d.status] ?? ''}`}>
                      {STATUS_LABELS[d.status] ?? d.status}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right text-slate-900">
                    {d.totalAmount ? `${Number(d.totalAmount).toLocaleString('fr-FR')} XAF` : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
