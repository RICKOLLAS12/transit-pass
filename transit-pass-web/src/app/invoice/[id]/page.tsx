import { redirect, notFound } from 'next/navigation';
import { getToken } from '@/lib/auth';
import { getDeclaration } from '@/lib/api';
import { PrintButton } from './print-button';

const CHANNEL_LABELS: Record<string, string> = {
  AIR: 'Aéroport', SEA: 'Port maritime', LAND: 'Voie terrestre', RAIL: 'Voie ferrée',
};
const TYPE_LABELS: Record<string, string> = {
  VOYAGEUR: 'Voyageur', COLIS: 'Colis', COMMERCIAL: 'Commercial',
};
const PAYMENT_METHOD_LABELS: Record<string, string> = {
  MOBILE_MONEY: 'Mobile Money', BANK_CARD: 'Carte bancaire',
  WIRE_TRANSFER: 'Virement', CASH: 'Espèces',
};

export default async function InvoicePrintPage({
  params,
}: Readonly<{ params: Promise<{ id: string }> }>) {
  const token = await getToken();
  if (!token) redirect('/login');

  const { id } = await params;
  const declaration = await getDeclaration(token, id).catch(() => null);
  if (!declaration) notFound();
  if (!declaration.invoice) notFound();

  const { invoice, payment } = declaration;
  const taxes = (invoice.taxesSnapshot as any[]) ?? [];
  const fees  = (invoice.feesSnapshot  as any[]) ?? [];
  const totalTaxes = taxes.reduce((s: number, t: any) => s + Number(t.amount), 0);
  const totalFees  = fees.reduce((s: number, f: any) => s + Number(f.amount), 0);

  const fmt = (n: number) => n.toLocaleString('fr-FR');

  return (
    <>
      {/* Print styles injected via style tag */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #invoice-root, #invoice-root * { visibility: visible; }
          #invoice-root { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
        #invoice-root {
          font-family: 'Times New Roman', Times, serif;
          font-size: 12pt;
          color: #000;
          background: #fff;
          max-width: 800px;
          margin: 0 auto;
          padding: 32px;
        }
        #invoice-root table { width: 100%; border-collapse: collapse; }
        #invoice-root th { border-bottom: 2px solid #000; padding: 6px 8px; text-align: left; font-size: 10pt; }
        #invoice-root td { border-bottom: 1px solid #ccc; padding: 7px 8px; }
        #invoice-root .right { text-align: right; }
        @page { margin: 18mm 14mm; size: A4; }
      `}</style>

      <div id="invoice-root">
        <PrintButton />

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: 22, lineHeight: 1 }}>TransitPass</div>
            <div style={{ fontSize: 11, marginTop: 4 }}>Direction Générale des Douanes et Droits Indirects</div>
            <div style={{ fontSize: 11 }}>République du Congo</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 'bold', fontSize: 20, letterSpacing: 2 }}>FACTURE</div>
            <div style={{ fontFamily: 'Courier New, monospace', fontWeight: 'bold', fontSize: 14, marginTop: 2 }}>
              {invoice.invoiceNumber}
            </div>
            <div style={{ fontSize: 10, color: '#444', marginTop: 4 }}>
              Émise le {new Date(invoice.generatedAt).toLocaleDateString('fr-FR', {
                day: '2-digit', month: 'long', year: 'numeric',
              })}
            </div>
          </div>
        </div>

        <hr style={{ borderTop: '1px solid #000', marginBottom: 24 }} />

        {/* Declaration + Declarant */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 9, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid #000', paddingBottom: 3, marginBottom: 8 }}>
              Déclaration
            </div>
            <div style={{ fontFamily: 'Courier New, monospace', fontWeight: 'bold', fontSize: 14 }}>
              {declaration.declarationNumber}
            </div>
            <div style={{ marginTop: 6, fontSize: 11 }}>Type : {TYPE_LABELS[declaration.type]}</div>
            <div style={{ fontSize: 11 }}>Canal : {CHANNEL_LABELS[declaration.entryChannel]}</div>
            <div style={{ fontSize: 11 }}>Origine : {declaration.countryOfOrigin}</div>
            <div style={{ fontSize: 10, color: '#555', marginTop: 4 }}>
              Soumise le {new Date(declaration.createdAt).toLocaleDateString('fr-FR')}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 9, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid #000', paddingBottom: 3, marginBottom: 8 }}>
              Déclarant
            </div>
            <div style={{ fontWeight: 'bold', fontSize: 13 }}>{declaration.declarantName}</div>
            <div style={{ fontSize: 11, marginTop: 4 }}>{declaration.declarantPhone}</div>
            {declaration.declarantEmail && <div style={{ fontSize: 11 }}>{declaration.declarantEmail}</div>}
          </div>
        </div>

        {/* Items (VOYAGEUR) */}
        {declaration.items?.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 9, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid #000', paddingBottom: 3, marginBottom: 8 }}>
              Articles déclarés
            </div>
            <table>
              <thead>
                <tr>
                  <th>Catégorie</th>
                  <th>Marque / Modèle</th>
                  <th>IMEI / S/N</th>
                  <th style={{ textAlign: 'center' }}>Qté</th>
                  <th className="right">Valeur déclarée</th>
                </tr>
              </thead>
              <tbody>
                {declaration.items.map((item: any) => (
                  <tr key={item.id}>
                    <td>{item.category}</td>
                    <td style={{ fontSize: 10 }}>{[item.brand, item.model].filter(Boolean).join(' ') || '—'}</td>
                    <td style={{ fontSize: 10, fontFamily: 'Courier New, monospace' }}>
                      {item.imei ? `IMEI: ${item.imei}` : item.serialNumber ? `S/N: ${item.serialNumber}` : '—'}
                    </td>
                    <td style={{ textAlign: 'center' }}>{item.quantity}</td>
                    <td className="right">{fmt(Number(item.declaredValue))} {item.currency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Taxes */}
        {taxes.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 9, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid #000', paddingBottom: 3, marginBottom: 8 }}>
              Taxes douanières
            </div>
            <table>
              <thead>
                <tr>
                  <th>Désignation</th>
                  <th>Type</th>
                  <th className="right">Montant (XAF)</th>
                </tr>
              </thead>
              <tbody>
                {taxes.map((t: any, i: number) => (
                  <tr key={t.id ?? i}>
                    <td>{t.name}</td>
                    <td style={{ fontSize: 10, textTransform: 'uppercase' }}>{t.taxType}</td>
                    <td className="right">{fmt(Number(t.amount))}</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={2} style={{ textAlign: 'right', fontWeight: 'bold', borderBottom: 'none', borderTop: '1px solid #000' }}>Sous-total taxes</td>
                  <td className="right" style={{ fontWeight: 'bold', borderTop: '1px solid #000', borderBottom: 'none' }}>{fmt(totalTaxes)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Fees */}
        {fees.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 9, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid #000', paddingBottom: 3, marginBottom: 8 }}>
              Frais et pénalités
            </div>
            <table>
              <thead>
                <tr>
                  <th>Désignation</th>
                  <th>Description</th>
                  <th className="right">Montant (XAF)</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((f: any, i: number) => (
                  <tr key={f.id ?? i}>
                    <td>{f.type}</td>
                    <td style={{ fontSize: 10 }}>{f.description ?? '—'}</td>
                    <td className="right">{fmt(Number(f.amount))}</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={2} style={{ textAlign: 'right', fontWeight: 'bold', borderBottom: 'none', borderTop: '1px solid #000' }}>Sous-total frais</td>
                  <td className="right" style={{ fontWeight: 'bold', borderTop: '1px solid #000', borderBottom: 'none' }}>{fmt(totalFees)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Grand total */}
        <hr style={{ borderTop: '2px solid #000', margin: '16px 0 12px' }} />
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 28 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: 1 }}>Montant total dû</div>
            <div style={{ fontSize: 24, fontWeight: 'bold', lineHeight: 1.2 }}>
              {fmt(Number(invoice.totalAmount))} XAF
            </div>
          </div>
        </div>

        {/* Payment */}
        {payment && (
          <div style={{ border: '1px solid #000', padding: '10px 14px', marginBottom: 24 }}>
            <div style={{ fontSize: 9, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>
              Paiement reçu — ACQUITTÉ
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
              <div>
                <div style={{ fontSize: 9, color: '#555' }}>Méthode</div>
                <div style={{ fontWeight: 'bold', fontSize: 11 }}>{PAYMENT_METHOD_LABELS[payment.method] ?? payment.method}</div>
              </div>
              <div>
                <div style={{ fontSize: 9, color: '#555' }}>Montant</div>
                <div style={{ fontWeight: 'bold', fontSize: 11 }}>{fmt(Number(payment.amount))} XAF</div>
              </div>
              {payment.transactionRef && (
                <div>
                  <div style={{ fontSize: 9, color: '#555' }}>Référence</div>
                  <div style={{ fontFamily: 'Courier New, monospace', fontSize: 10, fontWeight: 'bold' }}>{payment.transactionRef}</div>
                </div>
              )}
              {payment.paidAt && (
                <div>
                  <div style={{ fontSize: 9, color: '#555' }}>Date</div>
                  <div style={{ fontWeight: 'bold', fontSize: 11 }}>{new Date(payment.paidAt).toLocaleDateString('fr-FR')}</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Signature */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 24 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ border: '2px solid #000', width: 160, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: '#999' }}>
              Cachet &amp; Signature
            </div>
            <div style={{ fontSize: 9, marginTop: 6 }}>Agent des douanes</div>
          </div>
        </div>

        {/* Footer */}
        <hr style={{ borderTop: '1px solid #ccc', marginBottom: 10 }} />
        <div style={{ fontSize: 9, textAlign: 'center', color: '#555', lineHeight: 1.6 }}>
          <div>Ce document constitue une preuve officielle de paiement des droits et taxes de douane.</div>
          <div>TransitPass · Direction Générale des Douanes · République du Congo</div>
        </div>
      </div>
    </>
  );
}
