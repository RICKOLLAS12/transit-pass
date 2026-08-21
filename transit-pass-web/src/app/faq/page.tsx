import Link from "next/link";
import { ShieldCheck, ChevronDown, Menu } from "lucide-react";

const FAQ_GROUPS = [
  {
    group: "Déclaration",
    items: [
      {
        q: "Qui doit faire une déclaration ?",
        a: "Toute personne important des biens d'une valeur supérieure au seuil légal, ainsi que toute personne important des terminaux à capacité SIM (téléphones, tablettes, routeurs…), doit soumettre une déclaration à l'entrée sur le territoire congolais.",
      },
      {
        q: "Quand dois-je déclarer ?",
        a: "Pour les voyageurs, la déclaration doit être faite avant ou à l'arrivée à la frontière. Pour les colis et envois commerciaux, vous pouvez déclarer dès réception de votre numéro de tracking.",
      },
      {
        q: "Quels biens sont concernés ?",
        a: "Tout article importé d'une valeur supérieure au seuil d'exonération, ainsi que les appareils électroniques, terminaux SIM, véhicules, équipements informatiques et marchandises commerciales.",
      },
      {
        q: "Puis-je faire la déclaration depuis mon téléphone ?",
        a: "Oui. TransitPass est accessible depuis n'importe quel navigateur web, mobile ou desktop. Aucune application à installer.",
      },
    ],
  },
  {
    group: "Suivi & Paiement",
    items: [
      {
        q: "Comment retrouver ma déclaration ?",
        a: "Utilisez le champ de recherche sur la page d'accueil en saisissant votre numéro de déclaration au format TRP-AAAA-XXXXX. Vous recevez ce numéro par SMS dès la soumission.",
      },
      {
        q: "Comment payer mes taxes ?",
        a: "Une fois votre déclaration examinée par un agent, vous recevez un SMS avec le montant à régler. Vous pouvez payer en ligne via MTN Mobile Money ou Airtel Money, ou vous présenter directement au bureau de contrôle.",
      },
      {
        q: "Puis-je obtenir une facture ?",
        a: "Oui. Dès que le paiement est confirmé, une facture officielle est générée automatiquement. Vous pouvez la télécharger et l'imprimer directement depuis la page de suivi de votre déclaration.",
      },
      {
        q: "Que se passe-t-il si je ne déclare pas ?",
        a: "L'absence de déclaration peut entraîner la saisie des biens, des pénalités financières et des sanctions administratives conformément à la réglementation douanière en vigueur.",
      },
    ],
  },
  {
    group: "Taxes & Règles",
    items: [
      {
        q: "Les téléphones importés sont-ils taxés ?",
        a: "Oui. Conformément à la réglementation en vigueur, tout terminal à capacité SIM (2G/3G/4G/5G) est soumis à une taxe forfaitaire à l'importation, quel que soit le canal d'entrée.",
      },
      {
        q: "Comment est calculé le montant de mes taxes ?",
        a: "Le montant est calculé automatiquement selon les règles de taxation en vigueur (valeur déclarée, catégorie de l'article, usage personnel ou commercial). Pour les colis, le calcul est effectué par un agent des douanes lors de l'examen.",
      },
      {
        q: "Existe-t-il un seuil d'exonération ?",
        a: "Des seuils d'exonération peuvent s'appliquer selon la nature des biens et le statut du déclarant. Consultez le bureau des douanes pour connaître les seuils actuellement applicables.",
      },
    ],
  },
];

export default function FaqPage() {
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
            <Link href="/faq" className="text-slate-900 font-semibold">FAQ</Link>
            <Link href="/contact" className="hover:text-slate-900 transition-colors">Contact</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/declaration"
              className="hidden md:inline-flex bg-slate-900 hover:bg-slate-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Faire une déclaration
            </Link>
            <button className="md:hidden p-2 rounded-lg hover:bg-slate-100">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-slate-100 py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-emerald-600 font-semibold text-sm mb-3 tracking-wide">Support</p>
          <h1 className="text-5xl font-black tracking-tight mb-4">Questions fréquentes</h1>
          <p className="text-slate-500 text-lg">
            Tout ce que vous devez savoir sur le processus de déclaration, les taxes et le paiement.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-16 space-y-14">
        {FAQ_GROUPS.map(({ group, items }) => (
          <div key={group}>
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5 border-b border-slate-100 pb-3">
              {group}
            </h2>
            <div className="divide-y divide-slate-100">
              {items.map(({ q, a }) => (
                <details key={q} className="group py-1">
                  <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none font-semibold text-slate-900 hover:text-slate-700">
                    {q}
                    <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform shrink-0" />
                  </summary>
                  <p className="pb-5 text-slate-500 leading-relaxed text-sm">{a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}

        {/* CTA */}
        <div className="border border-slate-200 rounded-xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-slate-900 mb-1">Vous ne trouvez pas votre réponse ?</p>
            <p className="text-slate-500 text-sm">Notre équipe répond sous 24h ouvrées.</p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-flex bg-slate-900 hover:bg-slate-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
          >
            Nous contacter →
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            TransitPass
          </div>
          <p>© {new Date().getFullYear()} République du Congo — Tous droits réservés</p>
          <div className="flex gap-6">
            <Link href="/faq" className="hover:text-slate-900 transition-colors">FAQ</Link>
            <Link href="/contact" className="hover:text-slate-900 transition-colors">Contact</Link>
            <Link href="/login" className="hover:text-slate-900 transition-colors">Agents</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
