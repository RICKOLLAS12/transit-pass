import Link from "next/link";
import { ShieldCheck, MapPin, Phone, Mail, Clock, Menu } from "lucide-react";

const OFFICES = [
  {
    name: "Bureau principal — Brazzaville",
    address: "Direction Générale des Douanes, Avenue de l'Indépendance, Brazzaville",
    phone: "+242 06 XXX XXXX",
    hours: "Lun – Ven : 7h30 – 15h30",
    channel: "Aéroport Maya-Maya",
  },
  {
    name: "Bureau de Pointe-Noire",
    address: "Port Autonome de Pointe-Noire, Zone douanière, Pointe-Noire",
    phone: "+242 05 XXX XXXX",
    hours: "Lun – Sam : 7h – 18h",
    channel: "Port maritime",
  },
];

export default function ContactPage() {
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
            <Link href="/contact" className="text-slate-900 font-semibold">Contact</Link>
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
          <h1 className="text-5xl font-black tracking-tight mb-4">Contactez-nous</h1>
          <p className="text-slate-500 text-lg">
            Une question sur votre déclaration, un problème technique ou un renseignement douanier ?
            Notre équipe est disponible pour vous aider.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left — info */}
          <div className="space-y-10">

            {/* Contact channels */}
            <div className="space-y-5">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3">
                Canaux de contact
              </h2>
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-slate-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">Email</p>
                  <p className="text-slate-500 text-sm">support@transitpass.cg</p>
                  <p className="text-slate-400 text-xs mt-0.5">Réponse sous 24h ouvrées</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-slate-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">Téléphone</p>
                  <p className="text-slate-500 text-sm">+242 06 XXX XXXX</p>
                  <p className="text-slate-400 text-xs mt-0.5">Lun – Ven, 8h – 16h</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-slate-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">Heures d&apos;ouverture</p>
                  <p className="text-slate-500 text-sm">Lundi – Vendredi : 7h30 – 15h30</p>
                  <p className="text-slate-500 text-sm">Samedi : 8h – 12h (port uniquement)</p>
                  <p className="text-slate-400 text-xs mt-0.5">Fermé les jours fériés</p>
                </div>
              </div>
            </div>

            {/* Offices */}
            <div className="space-y-5">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3">
                Bureaux douaniers
              </h2>
              {OFFICES.map((o) => (
                <div key={o.name} className="border border-slate-100 rounded-xl p-5 space-y-3">
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{o.name}</p>
                    <span className="inline-block mt-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {o.channel}
                    </span>
                  </div>
                  <div className="space-y-1.5 text-sm text-slate-500">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" />
                      {o.address}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                      {o.phone}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                      {o.hours}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3 mb-8">
              Envoyer un message
            </h2>
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Prénom</label>
                  <input
                    type="text"
                    placeholder="Jean"
                    className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Nom</label>
                  <input
                    type="text"
                    placeholder="Mobembo"
                    className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                <input
                  type="email"
                  placeholder="jean@email.com"
                  className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  N° de déclaration <span className="text-slate-400 font-normal">(optionnel)</span>
                </label>
                <input
                  type="text"
                  placeholder="TRP-2026-00001"
                  className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Sujet</label>
                <select className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent">
                  <option value="">Sélectionnez un sujet</option>
                  <option>Question sur ma déclaration</option>
                  <option>Problème de paiement</option>
                  <option>Calcul des taxes</option>
                  <option>Problème technique</option>
                  <option>Autre</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
                <textarea
                  rows={5}
                  placeholder="Décrivez votre demande en détail..."
                  className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-700 text-white font-semibold py-3 rounded-lg transition-colors text-sm"
              >
                Envoyer le message
              </button>

              <p className="text-xs text-slate-400 text-center">
                Vos données sont traitées conformément à la réglementation en vigueur.
              </p>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-10 mt-10">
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
