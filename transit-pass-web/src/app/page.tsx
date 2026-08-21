import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Check, Menu } from "lucide-react";
import { CheckChecker } from "@/components/check-checker";

const FEATURES = [
  { title: "Déclaration en ligne", desc: "Soumettez votre déclaration depuis votre téléphone avant même d'arriver à la frontière." },
  { title: "Calcul automatique des taxes", desc: "Le montant dû est calculé instantanément selon les règles douanières en vigueur." },
  { title: "Suivi en temps réel", desc: "Suivez l'état de votre déclaration à chaque étape du processus de contrôle." },
  { title: "Paiement Mobile Money", desc: "Réglez vos droits de douane via MTN Mobile Money ou Airtel Money, sans file d'attente." },
  { title: "Facture officielle", desc: "Téléchargez votre reçu officiel dès la confirmation du paiement." },
  { title: "Couverture nationale", desc: "Tous les points d'entrée : aéroport, port, frontières terrestres et voie ferrée." },
];

const CHANNELS = [
  { label: "Aéroport de Maya-Maya", code: "AIR" },
  { label: "Port de Pointe-Noire", code: "SEA" },
  { label: "Frontières terrestres", code: "LAND" },
  { label: "Voie ferrée CFCO", code: "RAIL" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">

      {/* ── Nav ── */}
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
            <Link
              href="/declaration"
              className="hidden md:inline-flex items-center bg-slate-900 hover:bg-slate-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Faire une déclaration
            </Link>
            <button className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left */}
        <div>
          <p className="text-emerald-600 font-semibold text-sm mb-4 tracking-wide">
            Déclaration douanière officielle · République du Congo
          </p>
          <h1 className="text-5xl md:text-6xl font-black leading-tight tracking-tight mb-6">
            Déclarez vos biens importés en toute simplicité
          </h1>
          <p className="text-slate-500 text-lg leading-relaxed mb-10 max-w-lg">
            Enregistrez vos articles dès votre arrivée à la frontière, calculez vos taxes
            et payez en ligne en quelques minutes.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <Link
              href="/declaration"
              className="inline-flex items-center bg-slate-900 hover:bg-slate-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Faire une déclaration
            </Link>
            <Link
              href="#verifier"
              className="inline-flex items-center border border-slate-300 hover:border-slate-500 text-slate-700 font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Vérifier ma déclaration →
            </Link>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-slate-500">
            {CHANNELS.map((c) => (
              <div key={c.code} className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                {c.label}
              </div>
            ))}
          </div>
        </div>

        {/* Right — image mosaic */}
        <div className="hidden lg:grid grid-cols-2 gap-3 h-[520px]">
          {/* Tall left — frontière */}
          <div className="relative rounded-2xl overflow-hidden row-span-2">
            <Image src="/frontiere.jpg" alt="Frontière du Congo" fill className="object-cover" />
          </div>
          {/* Top right — agent */}
          <div className="relative rounded-2xl overflow-hidden">
            <Image src="/agnet.jpg" alt="Agent des douanes" fill className="object-cover" />
          </div>
          {/* Bottom right — port */}
          <div className="relative rounded-2xl overflow-hidden">
            <Image src="/port_pointe-noire.jpg" alt="Port de Pointe-Noire" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* ── Trust bar ── */}
      <div className="border-y border-slate-100 bg-slate-50 py-5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm font-semibold text-slate-400 uppercase tracking-widest">
            <span>Aéroport Maya-Maya</span>
            <span className="w-px h-4 bg-slate-200" />
            <span>Port de Pointe-Noire</span>
            <span className="w-px h-4 bg-slate-200" />
            <span>Douane du Congo</span>
            <span className="w-px h-4 bg-slate-200" />
            <span>DGDDI</span>
            <span className="w-px h-4 bg-slate-200" />
            <span>République du Congo</span>
          </div>
        </div>
      </div>

      {/* ── Check section ── */}
      <section id="verifier" className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-emerald-600 font-semibold text-sm mb-3 tracking-wide">
            Suivi de déclaration
          </p>
          <h2 className="text-4xl font-black leading-tight tracking-tight mb-4">
            Suivez l&apos;état de votre déclaration en temps réel
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            Entrez votre numéro de déclaration pour connaître instantanément son statut,
            le montant des taxes dues et accéder à votre facture en cas de paiement confirmé.
          </p>
        </div>
        <div className="space-y-4">
          <CheckCheckerLight />
          <p className="text-slate-400 text-xs">
            Format : <span className="font-mono text-slate-600">TRP-2026-00001</span>
          </p>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-emerald-600 font-semibold text-sm mb-3 tracking-wide">
                Une plateforme complète
              </p>
              <h2 className="text-4xl font-black leading-tight tracking-tight mb-4">
                Tout pour simplifier votre passage en douane
              </h2>
              <p className="text-slate-500 text-base leading-relaxed mb-8">
                TransitPass digitalise l&apos;intégralité du processus douanier — de la
                déclaration initiale au paiement final — pour vous faire gagner du temps.
              </p>
              <Link
                href="/declaration"
                className="inline-flex items-center bg-slate-900 hover:bg-slate-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
              >
                Commencer maintenant →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FEATURES.map((f) => (
                <div key={f.title} className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm mb-1">{f.title}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Steps ── */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <p className="text-emerald-600 font-semibold text-sm mb-3 tracking-wide text-center">
          Simple &amp; rapide
        </p>
        <h2 className="text-4xl font-black text-center mb-16 tracking-tight">
          3 étapes pour déclarer vos biens
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { n: "01", title: "Remplissez le formulaire", desc: "Saisissez vos informations personnelles et la liste de vos articles importés depuis n'importe quel appareil." },
            { n: "02", title: "Recevez votre numéro", desc: "Un numéro de déclaration unique vous est attribué immédiatement. Conservez-le pour le suivi." },
            { n: "03", title: "Payez vos taxes", desc: "Réglez le montant dû via Mobile Money dès que votre déclaration est examinée par les agents." },
          ].map((s) => (
            <div key={s.n} className="flex flex-col gap-4">
              <span className="text-6xl font-black text-slate-100 leading-none">{s.n}</span>
              <h3 className="font-bold text-xl text-slate-900">{s.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA band ── */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black text-white mb-4 tracking-tight">
            Prêt à déclarer vos biens ?
          </h2>
          <p className="text-slate-400 mb-8 text-lg">
            Le processus prend moins de 5 minutes. Ayez votre pièce d&apos;identité et la
            liste de vos articles à portée de main.
          </p>
          <Link
            href="/declaration"
            className="inline-flex items-center bg-white hover:bg-slate-100 text-slate-900 font-bold px-8 py-3.5 rounded-lg transition-colors"
          >
            Commencer ma déclaration →
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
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

// Version claire du checker (fond blanc)
function CheckCheckerLight() {
  return <CheckChecker variant="light" />;
}
