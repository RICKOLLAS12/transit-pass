import Link from 'next/link';
import { redirect, notFound } from 'next/navigation';
import { ArrowLeft, Clock, Package, CheckCircle, AlertCircle, FileText, CreditCard, Receipt, ExternalLink } from 'lucide-react';
import { getToken } from '@/lib/auth';
import { getDeclaration, getTaxRules } from '@/lib/api';
import { TaxPanel } from './tax-panel';
import { StatusPanel } from './status-panel';

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  SUBMITTED:         { label: 'Soumise',               color: 'text-blue-600 bg-blue-50 border-blue-200' },
  AWAITING_PARCEL:   { label: 'En attente du colis',    color: 'text-amber-600 bg-amber-50 border-amber-200' },
  RECEIVED:          { label: 'Colis reçu',             color: 'text-cyan-600 bg-cyan-50 border-cyan-200' },
  UNDER_EXAMINATION: { label: 'En cours d\'examen',     color: 'text-purple-600 bg-purple-50 border-purple-200' },
  PENDING_PAYMENT:   { label: 'En attente de paiement', color: 'text-orange-600 bg-orange-50 border-orange-200' },
  PAID:              { label: 'Payée',                  color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
  CLOSED:            { label: 'Clôturée',               color: 'text-slate-600 bg-slate-50 border-slate-200' },
};

const TYPE_LABELS: Record<string, string> = {
  VOYAGEUR: 'Voyageur', COLIS: 'Colis', COMMERCIAL: 'Commercial',
};

const CHANNEL_LABELS: Record<string, string> = {
  AIR: 'Aéroport', SEA: 'Port maritime', LAND: 'Voie terrestre', RAIL: 'Voie ferrée',
};

const USAGE_LABELS: Record<string, string> = {
  PERSONAL: 'Personnel', PROFESSIONAL: 'Professionnel', COMMERCIAL: 'Commercial',
};

const PAYMENT_METHOD_LABELS: Record<string, string> = {
  MOBILE_MONEY: 'Mobile Money', BANK_CARD: 'Carte bancaire',
  WIRE_TRANSFER: 'Virement', CASH: 'Espèces',
};

export default async function DeclarationDetailPage({
  params,
}: Readonly<{
  params: Promise<{ id: string }>;
}>) {
  const token = await getToken();
  if (!token) redirect('/login');

  const { id } = await params;

  const [declaration, rules] = await Promise.all([
    getDeclaration(token, id).catch(() => null),
    getTaxRules(token).catch(() => []),
  ]);

  if (!declaration) notFound();

  const statusInfo = STATUS_MAP[declaration.status] ?? STATUS_MAP.SUBMITTED;
  const canModify = declaration.status === 'UNDER_EXAMINATION';
  const isColis = declaration.type === 'COLIS' || declaration.type === 'COMMERCIAL';

  return (
    <div className="p-8 space-y-6">
      {/* Back */}
      <Link
        href="/dashboard/declarations"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft className="w-4 h-4" />
        Déclarations
      </Link>

      {/* Header card */}
      <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <p className="text-xs text-slate-500 mb-1">Numéro de déclaration</p>
            <h1 className="text-2xl font-bold font-mono text-slate-900">{declaration.declarationNumber}</h1>
            <p className="text-sm text-slate-500 mt-1">
              {TYPE_LABELS[declaration.type]} · {CHANNEL_LABELS[declaration.entryChannel]} · {declaration.countryOfOrigin}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              Créée le {new Date(declaration.createdAt).toLocaleDateString('fr-FR', {
                day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
              })}
            </p>
          </div>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-semibold ${statusInfo.color}`}>
            {statusInfo.label}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Declarant */}
        <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6 space-y-4">
          <h2 className="font-semibold text-slate-900">Déclarant</h2>
          <InfoGrid>
            <InfoItem label="Nom complet" value={declaration.declarantName} />
            <InfoItem label="Téléphone" value={declaration.declarantPhone} />
            {declaration.declarantEmail && <InfoItem label="Email" value={declaration.declarantEmail} />}
            {!isColis && (
              <InfoItem label="Canal d'entrée" value={CHANNEL_LABELS[declaration.entryChannel] ?? declaration.entryChannel} />
            )}
            {!isColis && (
              <InfoItem label="Pays d'origine" value={declaration.countryOfOrigin} />
            )}
            {!isColis && declaration.declaredValue && (
              <InfoItem
                label="Valeur déclarée"
                value={`${Number(declaration.declaredValue).toLocaleString('fr-FR')} ${declaration.currency}`}
              />
            )}
          </InfoGrid>
        </div>

        {/* COLIS/COMMERCIAL details */}
        {isColis && (
          <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6 space-y-4">
            <h2 className="font-semibold text-slate-900">Détails du colis</h2>
            <InfoGrid>
              {declaration.trackingNumber && (
                <InfoItem label="N° de suivi" value={declaration.trackingNumber} mono />
              )}
              {declaration.category && <InfoItem label="Catégorie" value={declaration.category} />}
              {declaration.contentDescription && (
                <InfoItem label="Description du contenu" value={declaration.contentDescription} />
              )}
              <InfoItem label="Canal d'entrée" value={CHANNEL_LABELS[declaration.entryChannel] ?? declaration.entryChannel} />
              <InfoItem label="Pays d'origine" value={declaration.countryOfOrigin} />
              {declaration.approximateWeight && (
                <InfoItem label="Poids approx." value={`${Number(declaration.approximateWeight)} kg`} />
              )}
              {declaration.declaredValue && (
                <InfoItem
                  label="Valeur déclarée"
                  value={`${Number(declaration.declaredValue).toLocaleString('fr-FR')} ${declaration.currency}`}
                />
              )}
            </InfoGrid>
          </div>
        )}

        {/* Linked parcel reception */}
        {declaration.parcelReception && (
          <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-slate-400" />
              <h2 className="font-semibold text-slate-900">Réception de colis</h2>
            </div>
            <InfoGrid>
              <InfoItem label="N° de suivi" value={declaration.parcelReception.trackingNumber} mono />
              {declaration.parcelReception.senderName && (
                <InfoItem label="Expéditeur" value={declaration.parcelReception.senderName} />
              )}
              {declaration.parcelReception.senderCity && (
                <InfoItem label="Ville d'origine" value={`${declaration.parcelReception.senderCity} (${declaration.parcelReception.countryOfOrigin})`} />
              )}
              {declaration.parcelReception.recipientName && (
                <InfoItem label="Destinataire" value={declaration.parcelReception.recipientName} />
              )}
              {declaration.parcelReception.recipientCity && (
                <InfoItem label="Ville de destination" value={declaration.parcelReception.recipientCity} />
              )}
              {declaration.parcelReception.weight && (
                <InfoItem label="Poids réel" value={`${Number(declaration.parcelReception.weight)} kg`} />
              )}
              {declaration.parcelReception.contentDescription && (
                <InfoItem label="Contenu" value={declaration.parcelReception.contentDescription} />
              )}
              {declaration.parcelReception.warehouse && (
                <InfoItem label="Entrepôt" value={declaration.parcelReception.warehouse} />
              )}
              {declaration.parcelReception.declaredValue && (
                <InfoItem
                  label="Valeur déclarée colis"
                  value={`${Number(declaration.parcelReception.declaredValue).toLocaleString('fr-FR')} ${declaration.parcelReception.currency ?? 'USD'}`}
                />
              )}
            </InfoGrid>
            {declaration.parcelReception.notes && (
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs text-slate-500 mb-1">Notes</p>
                <p className="text-sm text-slate-700">{declaration.parcelReception.notes}</p>
              </div>
            )}
          </div>
        )}

        {/* VOYAGEUR items */}
        {declaration.items?.length > 0 && (
          <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6 space-y-3">
            <h2 className="font-semibold text-slate-900">Articles déclarés ({declaration.items.length})</h2>
            {declaration.items.map((item: {
              id: string; category: string; brand: string | null; model: string | null;
              imei: string | null; serialNumber: string | null; quantity: number;
              declaredValue: string | number; currency: string; usage: string;
            }) => (
              <div key={item.id} className="border border-slate-100 rounded p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-slate-900">{item.category}</p>
                  <p className="text-sm font-semibold text-slate-700">
                    {Number(item.declaredValue).toLocaleString('fr-FR')} {item.currency}
                  </p>
                </div>
                {item.brand && <p className="text-sm text-slate-500">{item.brand} {item.model}</p>}
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                  <span>Qté : {item.quantity}</span>
                  <span>Usage : {USAGE_LABELS[item.usage] ?? item.usage}</span>
                  {item.imei && <span>IMEI : {item.imei}</span>}
                  {item.serialNumber && <span>S/N : {item.serialNumber}</span>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Examination info */}
        {declaration.examinedBy && (
          <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6 space-y-4">
            <h2 className="font-semibold text-slate-900">Examen douanier</h2>
            <InfoGrid>
              <InfoItem label="Examiné par" value={declaration.examinedBy.fullName} />
              {declaration.examinedAt && (
                <InfoItem
                  label="Date d'examen"
                  value={new Date(declaration.examinedAt).toLocaleString('fr-FR')}
                />
              )}
              {declaration.totalTaxes != null && (
                <InfoItem label="Total taxes" value={`${Number(declaration.totalTaxes).toLocaleString('fr-FR')} XAF`} />
              )}
              {declaration.totalFees != null && (
                <InfoItem label="Total frais" value={`${Number(declaration.totalFees).toLocaleString('fr-FR')} XAF`} />
              )}
              {declaration.totalPenalties != null && Number(declaration.totalPenalties) > 0 && (
                <InfoItem label="Pénalités" value={`${Number(declaration.totalPenalties).toLocaleString('fr-FR')} XAF`} />
              )}
              {declaration.totalAmount != null && (
                <InfoItem label="Montant total dû" value={`${Number(declaration.totalAmount).toLocaleString('fr-FR')} XAF`} />
              )}
            </InfoGrid>
          </div>
        )}

        {/* Fees */}
        {declaration.fees?.length > 0 && (
          <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6 space-y-3">
            <h2 className="font-semibold text-slate-900">Frais ({declaration.fees.length})</h2>
            {declaration.fees.map((fee: {
              id: string; type: string; amount: string | number;
              description: string | null; addedBy: { fullName: string }; createdAt: string;
            }) => (
              <div key={fee.id} className="flex items-start justify-between py-2 border-b border-slate-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-900">{fee.type}</p>
                  {fee.description && <p className="text-xs text-slate-500">{fee.description}</p>}
                  <p className="text-xs text-slate-400">Par {fee.addedBy.fullName}</p>
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {Number(fee.amount).toLocaleString('fr-FR')} XAF
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Payment */}
        {declaration.payment && (
          <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-slate-400" />
              <h2 className="font-semibold text-slate-900">Paiement</h2>
            </div>
            <InfoGrid>
              <InfoItem label="Méthode" value={PAYMENT_METHOD_LABELS[declaration.payment.method] ?? declaration.payment.method} />
              <InfoItem label="Montant" value={`${Number(declaration.payment.amount).toLocaleString('fr-FR')} XAF`} />
              {declaration.payment.transactionRef && (
                <InfoItem label="Référence" value={declaration.payment.transactionRef} mono />
              )}
              {declaration.payment.paidAt && (
                <InfoItem label="Payé le" value={new Date(declaration.payment.paidAt).toLocaleString('fr-FR')} />
              )}
            </InfoGrid>
          </div>
        )}

        {/* Invoice */}
        {declaration.invoice && (
          <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Receipt className="w-4 h-4 text-slate-400" />
                <h2 className="font-semibold text-slate-900">Facture</h2>
              </div>
              <Link
                href={`/invoice/${id}`}
                target="_blank"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Voir &amp; Imprimer
              </Link>
            </div>
            <InfoGrid>
              <InfoItem label="N° facture" value={declaration.invoice.invoiceNumber} mono />
              <InfoItem label="Montant total" value={`${Number(declaration.invoice.totalAmount).toLocaleString('fr-FR')} XAF`} />
              <InfoItem label="Générée le" value={new Date(declaration.invoice.generatedAt).toLocaleString('fr-FR')} />
            </InfoGrid>
          </div>
        )}

        {/* Documents */}
        {declaration.documents?.length > 0 && (
          <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6 space-y-3">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-400" />
              <h2 className="font-semibold text-slate-900">Documents ({declaration.documents.length})</h2>
            </div>
            {declaration.documents.map((doc: { id: string; type: string; fileUrl: string; uploadedAt: string }) => (
              <div key={doc.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-900">{doc.type}</p>
                  <p className="text-xs text-slate-400">{new Date(doc.uploadedAt).toLocaleDateString('fr-FR')}</p>
                </div>
                <a
                  href={doc.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-emerald-600 hover:underline"
                >
                  Voir
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Event history */}
        {declaration.eventHistory?.length > 0 && (
          <div className="bg-white rounded-md shadow-sm border border-slate-100 p-6 lg:col-span-2">
            <h2 className="font-semibold text-slate-900 mb-4">Historique des événements</h2>
            <div className="space-y-3">
              {declaration.eventHistory.map((ev: {
                id: string; event: string; description: string | null;
                createdAt: string; performedBy?: { fullName: string } | null;
              }) => (
                <div key={ev.id} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{ev.event}</p>
                    {ev.description && <p className="text-xs text-slate-500">{ev.description}</p>}
                    <p className="text-xs text-slate-400">
                      {new Date(ev.createdAt).toLocaleString('fr-FR')}
                      {ev.performedBy ? ` · ${ev.performedBy.fullName}` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Status transitions */}
      <StatusPanel declarationId={id} status={declaration.status} />

      {/* Tax panel */}
      <TaxPanel
        declarationId={id}
        taxes={declaration.taxes ?? []}
        rules={rules}
        canModify={canModify}
        totalAmount={declaration.totalAmount}
      />

      {/* Banners */}
      {declaration.status === 'PENDING_PAYMENT' && (
        <div className="bg-orange-50 border border-orange-200 rounded-md p-6 text-center">
          <AlertCircle className="w-10 h-10 text-orange-500 mx-auto mb-3" />
          <h3 className="font-bold text-slate-900 mb-1">En attente de paiement</h3>
          <p className="text-sm text-slate-600">
            Montant dû : <span className="font-bold text-orange-700">{Number(declaration.totalAmount).toLocaleString('fr-FR')} XAF</span>
          </p>
        </div>
      )}

      {declaration.status === 'PAID' && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-md p-6 text-center">
          <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
          <h3 className="font-bold text-slate-900 mb-1">Paiement confirmé</h3>
          <p className="text-sm text-slate-500">Le déclarant a réglé les taxes dues.</p>
        </div>
      )}

      {declaration.status === 'SUBMITTED' && declaration.type !== 'VOYAGEUR' && (
        <div className="bg-amber-50 border border-amber-200 rounded-md p-5 flex items-center gap-3">
          <Package className="w-5 h-5 text-amber-600 shrink-0" />
          <p className="text-sm text-slate-700">En attente de réception physique du colis avant examen.</p>
        </div>
      )}

      {declaration.status === 'AWAITING_PARCEL' && (
        <div className="bg-amber-50 border border-amber-200 rounded-md p-5 flex items-center gap-3">
          <Clock className="w-5 h-5 text-amber-600 shrink-0" />
          <p className="text-sm text-slate-700">Le colis n&apos;a pas encore été réceptionné au bureau de contrôle.</p>
        </div>
      )}
    </div>
  );
}

function InfoGrid({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">{children}</div>;
}

function InfoItem({ label, value, mono }: Readonly<{ label: string; value: string; mono?: boolean }>) {
  return (
    <div>
      <p className="text-xs text-slate-500 mb-0.5">{label}</p>
      <p className={`font-medium text-slate-900 ${mono ? 'font-mono text-xs' : ''}`}>{value}</p>
    </div>
  );
}
