import Link from "next/link";
import { checkDeclaration } from "@/lib/api";
import { ShieldCheck, Package, CheckCircle, Clock, AlertCircle, XCircle, ArrowLeft, Printer, Menu } from "lucide-react";
import { PaymentForm } from "./payment-form";

// ── Stepper ─────────────────────────────────────────────────────────────────
type Step = { status: string; label: string; desc: string };

const STEPS_VOYAGEUR: Step[] = [
  { status: "SUBMITTED",         label: "Soumise",      desc: "Déclaration enregistrée" },
  { status: "UNDER_EXAMINATION", label: "En examen",    desc: "Vérification par un agent" },
  { status: "PENDING_PAYMENT",   label: "Paiement",     desc: "Règlement des taxes" },
  { status: "PAID",              label: "Payée",        desc: "Dossier finalisé" },
];

const STEPS_COLIS: Step[] = [
  { status: "SUBMITTED",         label: "Soumise",      desc: "Déclaration enregistrée" },
  { status: "AWAITING_PARCEL",   label: "Att. colis",   desc: "Réception du colis" },
  { status: "UNDER_EXAMINATION", label: "En examen",    desc: "Vérification par un agent" },
  { status: "PENDING_PAYMENT",   label: "Paiement",     desc: "Règlement des taxes" },
  { status: "PAID",              label: "Payée",        desc: "Dossier finalisé" },
];

function DeclarationStepper({ type, status }: { type: string; status: string }) {
  const steps = type === "VOYAGEUR" ? STEPS_VOYAGEUR : STEPS_COLIS;
  const currentIdx = steps.findIndex(s => s.status === status);
  const activeIdx = currentIdx === -1 ? 0 : currentIdx;

  return (
    <div className="border border-slate-100 rounded-xl px-6 py-5 mb-6">
      <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Progression</p>
      <ol className="flex items-start gap-0">
        {steps.map((step, idx) => {
          const done    = idx < activeIdx;
          const current = idx === activeIdx;
          const last    = idx === steps.length - 1;
          return (
            <li key={step.status} className="flex-1 flex flex-col items-center relative">
              {/* Connector line */}
              {!last && (
                <div className={`absolute left-1/2 top-4 w-full h-0.5 ${done ? "bg-slate-900" : "bg-slate-100"}`} />
              )}
              {/* Circle */}
              <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${
                done    ? "bg-slate-900 border-slate-900 text-white" :
                current ? "bg-white border-slate-900 text-slate-900" :
                          "bg-white border-slate-200 text-slate-300"
              }`}>
                {done
                  ? <CheckCircle className="w-4 h-4" />
                  : <span className="text-xs font-bold">{idx + 1}</span>
                }
              </div>
              {/* Label */}
              <p className={`mt-2 text-xs font-semibold text-center ${
                current ? "text-slate-900" : done ? "text-slate-500" : "text-slate-300"
              }`}>{step.label}</p>
              <p className={`text-[10px] text-center leading-tight mt-0.5 hidden sm:block ${
                current ? "text-slate-500" : "text-slate-300"
              }`}>{step.desc}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const STATUS_MAP: Record<string, { label: string; color: string; icon: React.ComponentType<{ className?: string }> }> = {
  SUBMITTED:         { label: "Soumise",               color: "text-blue-600 bg-blue-50 border-blue-200",    icon: Clock },
  AWAITING_PARCEL:   { label: "En attente du colis",    color: "text-amber-600 bg-amber-50 border-amber-200", icon: Package },
  RECEIVED:          { label: "Colis reçu",             color: "text-cyan-600 bg-cyan-50 border-cyan-200",    icon: Package },
  UNDER_EXAMINATION: { label: "En cours d'examen",      color: "text-purple-600 bg-purple-50 border-purple-200", icon: Clock },
  PENDING_PAYMENT:   { label: "En attente de paiement", color: "text-orange-600 bg-orange-50 border-orange-200", icon: AlertCircle },
  PAID:              { label: "Payée",                  color: "text-emerald-600 bg-emerald-50 border-emerald-200", icon: CheckCircle },
  CLOSED:            { label: "Clôturée",               color: "text-slate-600 bg-slate-50 border-slate-200",  icon: CheckCircle },
};

const TYPE_LABELS: Record<string, string> = {
  VOYAGEUR: "Voyageur",
  COLIS: "Colis",
  COMMERCIAL: "Commercial",
};

const CHANNEL_LABELS: Record<string, string> = {
  AIR: "Aéroport",
  SEA: "Port maritime",
  LAND: "Voie terrestre",
  RAIL: "Voie ferrée",
};

export default async function CheckPage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  const declaration = await checkDeclaration(decodeURIComponent(number)).catch(() => null);

  if (!declaration) {
    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col">
        <header className="sticky top-0 z-50 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              TransitPass
            </Link>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <Link href="/declaration" className="hover:text-slate-900 transition-colors">Déclarer</Link>
              <Link href="/faq" className="hover:text-slate-900 transition-colors">FAQ</Link>
              <Link href="/contact" className="hover:text-slate-900 transition-colors">Contact</Link>
            </nav>
            <button className="md:hidden p-2 rounded-lg hover:bg-slate-100">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </header>
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-20">
          <div className="border border-slate-100 rounded-xl p-10 max-w-md w-full text-center">
            <XCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h1 className="text-2xl font-black tracking-tight text-slate-900 mb-2">Déclaration introuvable</h1>
            <p className="text-slate-500 mb-6">
              Aucune déclaration ne correspond au numéro{" "}
              <span className="font-mono font-semibold text-slate-700">{number}</span>.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour à l&apos;accueil
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const statusInfo = STATUS_MAP[declaration.status] ?? STATUS_MAP.SUBMITTED;
  const StatusIcon = statusInfo.icon;

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            TransitPass
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="/declaration" className="hover:text-slate-900 transition-colors">Déclarer</Link>
            <Link href="/faq" className="hover:text-slate-900 transition-colors">FAQ</Link>
            <Link href="/contact" className="hover:text-slate-900 transition-colors">Contact</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/" className="hidden md:inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Retour
            </Link>
            <button className="md:hidden p-2 rounded-lg hover:bg-slate-100">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12">

        {/* Numéro + statut — pleine largeur */}
        <div className="border border-slate-100 rounded-xl p-6 mb-6">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Numéro de déclaration</p>
              <h1 className="text-3xl font-black font-mono tracking-tight text-slate-900">{declaration.declarationNumber}</h1>
              <p className="text-sm text-slate-500 mt-1">
                {TYPE_LABELS[declaration.type] ?? declaration.type}
                {" · "}
                {CHANNEL_LABELS[declaration.entryChannel] ?? declaration.entryChannel}
                {" · "}
                {declaration.countryOfOrigin}
              </p>
            </div>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-semibold ${statusInfo.color}`}>
              <StatusIcon className="w-4 h-4" />
              {statusInfo.label}
            </span>
          </div>
        </div>

        {/* Stepper */}
        <DeclarationStepper type={declaration.type} status={declaration.status} />

        {/* 2-colonnes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Gauche — infos déclarant + détails */}
          <div className="space-y-5">

            <div className="border border-slate-100 rounded-xl p-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3 mb-5">Déclarant</h2>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-500 mb-0.5">Nom</p>
                  <p className="font-semibold text-slate-900">{declaration.declarantName}</p>
                </div>
                <div>
                  <p className="text-slate-500 mb-0.5">Téléphone</p>
                  <p className="font-semibold text-slate-900">{declaration.declarantPhone}</p>
                </div>
                {declaration.declarantEmail && (
                  <div className="col-span-2">
                    <p className="text-slate-500 mb-0.5">Email</p>
                    <p className="font-semibold text-slate-900">{declaration.declarantEmail}</p>
                  </div>
                )}
                <div>
                  <p className="text-slate-500 mb-0.5">Canal d&apos;entrée</p>
                  <p className="font-semibold text-slate-900">
                    {CHANNEL_LABELS[declaration.entryChannel] ?? declaration.entryChannel ?? "—"}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 mb-0.5">Pays d&apos;origine</p>
                  <p className="font-semibold text-slate-900">{declaration.countryOfOrigin}</p>
                </div>
                <div>
                  <p className="text-slate-500 mb-0.5">Valeur déclarée</p>
                  <p className="font-semibold text-slate-900">
                    {Number(declaration.declaredValue).toLocaleString("fr-FR")} {declaration.currency}
                  </p>
                </div>
                {declaration.trackingNumber && (
                  <div className="col-span-2">
                    <p className="text-slate-500 mb-0.5">Numéro de tracking</p>
                    <p className="font-mono font-semibold text-slate-900">{declaration.trackingNumber}</p>
                  </div>
                )}
                {declaration.contentDescription && (
                  <div className="col-span-2">
                    <p className="text-slate-500 mb-0.5">Description du contenu</p>
                    <p className="font-semibold text-slate-900">{declaration.contentDescription}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Articles déclarés — VOYAGEUR */}
            {declaration.items?.length > 0 && (
              <div className="border border-slate-100 rounded-xl p-6">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3 mb-4">Articles déclarés</h2>
                <div className="space-y-4">
                  {declaration.items.map((item: {
                    id: string; category: string; brand: string | null; model: string | null;
                    imei: string | null; serialNumber: string | null; quantity: number;
                    declaredValue: string | number; currency: string; usage: string;
                  }) => (
                    <div key={item.id} className="border border-slate-50 rounded-lg p-4 text-sm">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-slate-900">{item.category}</span>
                        <span className="text-slate-500 text-xs">{item.usage}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                        {item.brand && <span>Marque : <strong>{item.brand}</strong></span>}
                        {item.model && <span>Modèle : <strong>{item.model}</strong></span>}
                        {item.imei && <span className="col-span-2 font-mono">IMEI : {item.imei}</span>}
                        {item.serialNumber && <span className="col-span-2 font-mono">S/N : {item.serialNumber}</span>}
                        <span>Valeur : <strong>{Number(item.declaredValue).toLocaleString("fr-FR")} {item.currency}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Réception colis */}
            {declaration.parcelReception && (
              <div className="border border-slate-100 rounded-xl p-6">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3 mb-4">Réception du colis</h2>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {declaration.parcelReception.senderName && (
                    <div>
                      <p className="text-slate-500 mb-0.5">Expéditeur</p>
                      <p className="font-semibold text-slate-900">{declaration.parcelReception.senderName}</p>
                    </div>
                  )}
                  {declaration.parcelReception.recipientName && (
                    <div>
                      <p className="text-slate-500 mb-0.5">Destinataire</p>
                      <p className="font-semibold text-slate-900">{declaration.parcelReception.recipientName}</p>
                    </div>
                  )}
                  {declaration.parcelReception.warehouseLocation && (
                    <div className="col-span-2">
                      <p className="text-slate-500 mb-0.5">Entrepôt</p>
                      <p className="font-semibold text-slate-900">{declaration.parcelReception.warehouseLocation}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>

          {/* Droite — taxes + action */}
          <div className="space-y-5">

            {/* Taxes */}
            {declaration.taxes?.length > 0 && (
              <div className="border border-slate-100 rounded-xl p-6">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3 mb-4">Taxes et frais</h2>
                <div className="space-y-2">
                  {declaration.taxes.map((tax: { id: string; name: string; taxType: string; amount: string | number }) => (
                    <div key={tax.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{tax.name}</p>
                        <p className="text-xs text-slate-400 uppercase">{tax.taxType}</p>
                      </div>
                      <span className="font-semibold text-slate-900 text-sm">
                        {Number(tax.amount).toLocaleString("fr-FR")} XAF
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between font-bold text-slate-900">
                  <span>Total</span>
                  <span>{Number(declaration.totalAmount).toLocaleString("fr-FR")} XAF</span>
                </div>
              </div>
            )}

            {/* Payment form */}
            {declaration.status === "PENDING_PAYMENT" && (
              <PaymentForm
                declarationId={declaration.id}
                totalAmount={Number(declaration.totalAmount)}
                defaultPhone={declaration.declarantPhone}
              />
            )}

            {/* Détails du paiement */}
            {declaration.payment && (
              <div className="border border-slate-100 rounded-xl p-6">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3 mb-4">Paiement</h2>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-slate-500 mb-0.5">Méthode</p>
                    <p className="font-semibold text-slate-900">{declaration.payment.method ?? "—"}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 mb-0.5">Montant</p>
                    <p className="font-semibold text-slate-900">
                      {Number(declaration.payment.amount).toLocaleString("fr-FR")} XAF
                    </p>
                  </div>
                  {declaration.payment.transactionRef && (
                    <div className="col-span-2">
                      <p className="text-slate-500 mb-0.5">Référence</p>
                      <p className="font-mono font-semibold text-slate-900">{declaration.payment.transactionRef}</p>
                    </div>
                  )}
                  {declaration.payment.paidAt && (
                    <div className="col-span-2">
                      <p className="text-slate-500 mb-0.5">Date</p>
                      <p className="font-semibold text-slate-900">
                        {new Date(declaration.payment.paidAt).toLocaleDateString("fr-FR", {
                          day: "2-digit", month: "long", year: "numeric"
                        })}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* PAID */}
            {declaration.status === "PAID" && (
              <div className="border border-slate-100 rounded-xl p-8 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-black tracking-tight text-slate-900 text-xl mb-2">Paiement confirmé</h3>
                <p className="text-sm text-slate-500 mb-6">
                  Votre déclaration a été réglée. Vous pouvez télécharger et imprimer votre facture officielle.
                </p>
                <Link
                  href={`/invoice/public/${encodeURIComponent(declaration.declarationNumber)}`}
                  target="_blank"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
                >
                  <Printer className="w-4 h-4" />
                  Imprimer la facture
                </Link>
              </div>
            )}

          </div>
        </div>

      </main>
    </div>
  );
}
