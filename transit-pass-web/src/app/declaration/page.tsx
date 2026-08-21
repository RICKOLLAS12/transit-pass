import Link from "next/link";
import { ShieldCheck, Menu } from "lucide-react";
import { DeclarationForm } from "@/components/declaration-form";
import { getCategories } from "@/lib/api";

export default async function DeclarationPage() {
  const categories = await getCategories().catch(() => []);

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
            <Link href="/declaration" className="text-slate-900 font-semibold">Déclarer</Link>
            <Link href="/faq" className="hover:text-slate-900 transition-colors">FAQ</Link>
            <Link href="/contact" className="hover:text-slate-900 transition-colors">Contact</Link>
          </nav>
          <button className="md:hidden p-2 rounded-lg hover:bg-slate-100">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Page header */}
      <section className="border-b border-slate-100 py-12 px-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-emerald-600 font-semibold text-sm mb-3 tracking-wide">Formulaire officiel</p>
          <h1 className="text-4xl font-black tracking-tight mb-3">Nouvelle déclaration</h1>
          <p className="text-slate-500">
            Remplissez le formulaire ci-dessous. Vous recevrez un SMS de confirmation
            avec votre numéro de déclaration dès la soumission.
          </p>
        </div>
      </section>

      {/* Form */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12">
        <DeclarationForm categories={categories} />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            TransitPass
          </div>
          <p>© {new Date().getFullYear()} République du Congo — Tous droits réservés</p>
          <div className="flex gap-6">
            <Link href="/faq" className="hover:text-slate-900 transition-colors">FAQ</Link>
            <Link href="/contact" className="hover:text-slate-900 transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
