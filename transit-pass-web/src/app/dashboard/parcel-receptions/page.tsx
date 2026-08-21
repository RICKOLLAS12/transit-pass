import Link from 'next/link';
import { redirect } from 'next/navigation';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { getToken } from '@/lib/auth';
import { getParcelReceptions } from '@/lib/api';
import { ReceptionForm } from './reception-form';

const CHANNEL_LABELS: Record<string, string> = {
  AIR: 'Aéroport', SEA: 'Port maritime', LAND: 'Voie terrestre', RAIL: 'Voie ferrée',
};

export default async function ParcelReceptionsPage() {
  const token = await getToken();
  if (!token) redirect('/login');

  const receptions: Array<{
    id: string; trackingNumber: string; senderName: string | null;
    senderCountry: string | null; recipientName: string | null; recipientPhone: string | null;
    entryChannel: string | null; warehouseLocation: string | null;
    declarationId: string | null; declaration: { declarationNumber: string } | null;
    createdAt: string;
  }> = await getParcelReceptions(token).catch(() => []);

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Réceptions de colis</h1>
        <p className="text-slate-500 text-sm mt-0.5">{receptions.length} colis enregistré(s)</p>
      </div>

      <ReceptionForm />

      {receptions.length === 0 ? (
        <div className="bg-white rounded-md border border-slate-100 p-12 text-center text-slate-400">
          Aucun colis enregistré.
        </div>
      ) : (
        <div className="bg-white rounded-md shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-100 bg-slate-50">
              <tr>
                <th className="text-left px-6 py-3 font-medium text-slate-500">Tracking</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Expéditeur</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Destinataire</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Canal</th>
                <th className="text-left px-4 py-3 font-medium text-slate-500">Déclaration</th>
                <th className="text-right px-6 py-3 font-medium text-slate-500">Date</th>
              </tr>
            </thead>
            <tbody>
              {receptions.map((r) => (
                <tr key={r.id} className="border-b border-slate-50 hover:bg-slate-50">
                  <td className="px-6 py-3">
                    <p className="font-mono text-slate-900 text-xs">{r.trackingNumber}</p>
                    {r.warehouseLocation && (
                      <p className="text-xs text-slate-400">{r.warehouseLocation}</p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-slate-900">{r.senderName ?? '—'}</p>
                    {r.senderCountry && <p className="text-xs text-slate-400">{r.senderCountry}</p>}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-slate-900">{r.recipientName ?? '—'}</p>
                    {r.recipientPhone && <p className="text-xs text-slate-400">{r.recipientPhone}</p>}
                  </td>
                  <td className="px-4 py-3 text-slate-500">
                    {r.entryChannel ? (CHANNEL_LABELS[r.entryChannel] ?? r.entryChannel) : '—'}
                  </td>
                  <td className="px-4 py-3">
                    {r.declarationId && r.declaration ? (
                      <Link
                        href={`/dashboard/declarations/${r.declarationId}`}
                        className="flex items-center gap-1.5 text-emerald-700 hover:underline text-xs"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {r.declaration.declarationNumber}
                      </Link>
                    ) : (
                      <span className="flex items-center gap-1.5 text-amber-600 text-xs">
                        <AlertCircle className="w-3.5 h-3.5" />
                        Non appariée
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-3 text-right text-slate-400 text-xs">
                    {new Date(r.createdAt).toLocaleDateString('fr-FR')}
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
