"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { submitDeclaration, Category } from "@/lib/api";
import { Loader2 } from "lucide-react";

type DeclarationType = "VOYAGEUR" | "COLIS" | "COMMERCIAL";

const CHANNELS = [
  { value: "AIR",  label: "Aéroport" },
  { value: "SEA",  label: "Port maritime" },
  { value: "LAND", label: "Voie terrestre" },
  { value: "RAIL", label: "Voie ferrée" },
];

const USAGES = [
  { value: "PERSONAL",     label: "Usage personnel" },
  { value: "PROFESSIONAL", label: "Usage professionnel" },
  { value: "COMMERCIAL",   label: "Usage commercial" },
];

const TYPE_DESCRIPTIONS: Record<DeclarationType, string> = {
  VOYAGEUR:   "Vous arrivez avec des articles dans vos bagages.",
  COLIS:      "Vous attendez un colis envoyé depuis l'étranger.",
  COMMERCIAL: "Importation à des fins commerciales.",
};

function groupCategories(categories: Category[]) {
  const map = new Map<string, Category[]>();
  for (const cat of categories) {
    if (!map.has(cat.group)) map.set(cat.group, []);
    map.get(cat.group)!.push(cat);
  }
  return Array.from(map.entries()).map(([group, items]) => ({ group, items }));
}

export function DeclarationForm({ categories }: { categories: Category[] }) {
  const grouped = groupCategories(categories);
  const SIM_CATEGORIES = categories.filter(c => c.hasImei).map(c => c.value);
  const router = useRouter();
  const [type, setType] = useState<DeclarationType>("VOYAGEUR");
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const fd = new FormData(e.currentTarget);
    const body: Record<string, unknown> = {
      type,
      declarantName:   fd.get("declarantName"),
      declarantPhone:  fd.get("declarantPhone"),
      declarantEmail:  fd.get("declarantEmail") || undefined,
      entryChannel:    fd.get("entryChannel"),
      countryOfOrigin: fd.get("countryOfOrigin"),
      declaredValue:   Number(fd.get("declaredValue")),
      currency:        fd.get("currency") || "USD",
      trackingNumber:       fd.get("trackingNumber") || undefined,
      category:             fd.get("colisCategory") || undefined,
      contentDescription:   fd.get("contentDescription") || undefined,
    };

    if (type === "VOYAGEUR") {
      body.items = [{
        category:     fd.get("itemCategory"),
        brand:        fd.get("itemBrand") || undefined,
        model:        fd.get("itemModel") || undefined,
        imei:         fd.get("itemImei") || undefined,
        serialNumber: fd.get("itemSerial") || undefined,
        quantity:     1,
        declaredValue: Number(fd.get("declaredValue")),
        currency:     fd.get("currency") || "USD",
        usage:        fd.get("itemUsage"),
      }];
    }

    const declaredValueNum = Number(fd.get("declaredValue"));
    if (!declaredValueNum || declaredValueNum <= 0) {
      toast.error("La valeur déclarée est requise et doit être supérieure à 0");
      setLoading(false);
      return;
    }

    try {
      const result = await submitDeclaration(body);
      toast.success("Déclaration soumise avec succès !");
      router.push(`/check/${result.declarationNumber}`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Erreur lors de la soumission";
      toast.error(Array.isArray(msg) ? msg.join(", ") : msg);
    } finally {
      setLoading(false);
    }
  }

  // ── Form ────────────────────────────────────────────────────────────────────
  return (
    <form onSubmit={handleSubmit} className="space-y-8">

      {/* Type selector */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3 mb-5">
          Type de déclaration
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {(["VOYAGEUR", "COLIS", "COMMERCIAL"] as DeclarationType[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`py-3 px-4 rounded-lg border text-sm font-semibold transition-all ${
                type === t
                  ? "bg-slate-900 border-slate-900 text-white"
                  : "border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900"
              }`}
            >
              {t === "VOYAGEUR" ? "Voyageur" : t === "COLIS" ? "Colis" : "Commercial"}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-400">{TYPE_DESCRIPTIONS[type]}</p>
      </div>

      {/* Personal info */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3 mb-5">
          Vos informations
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Nom complet *" name="declarantName" placeholder="Jean Mbemba" required />
          <Field label="Téléphone *" name="declarantPhone" placeholder="+242064000000" required type="tel" />
          <Field label="Email" name="declarantEmail" placeholder="email@exemple.com" type="email" className="sm:col-span-2" />
        </div>
      </div>

      {/* Customs info */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3 mb-5">
          Informations douanières
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Canal d&apos;entrée *</label>
            <select name="entryChannel" required className={selectClass}>
              <option value="">Sélectionner...</option>
              {CHANNELS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
          <Field label="Pays d'origine *" name="countryOfOrigin" placeholder="Chine, France, Émirats..." required />
          <Field label="Valeur déclarée *" name="declaredValue" placeholder="500" type="number" required />
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Devise</label>
            <select name="currency" className={selectClass} defaultValue="USD">
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="XAF">XAF</option>
            </select>
          </div>

          {(type === "COLIS" || type === "COMMERCIAL") && (
            <>
              <Field label="Numéro de tracking" name="trackingNumber" placeholder="RB123456789CN" className="sm:col-span-2" />
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Catégorie du colis</label>
                <select name="colisCategory" className={selectClass} defaultValue="">
                  <option value="">Non précisée</option>
                  {grouped.map(g => (
                    <optgroup key={g.group} label={g.group}>
                      {g.items.map(item => (
                        <option key={item.value} value={item.value}>{item.label}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Description du contenu</label>
                <textarea
                  name="contentDescription"
                  rows={3}
                  placeholder="Ex : 2 téléphones Samsung, 1 ordinateur portable, accessoires électroniques..."
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-none"
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Item — VOYAGEUR only */}
      {type === "VOYAGEUR" && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-3 mb-5">
            Article principal
          </h2>
          <p className="text-xs text-slate-400 mb-4">
            La taxe applicable est déterminée automatiquement selon la catégorie choisie.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Catégorie *</label>
              <select
                name="itemCategory"
                required
                className={selectClass}
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
              >
                <option value="" disabled>Sélectionner une catégorie...</option>
                {grouped.map(g => (
                  <optgroup key={g.group} label={g.group}>
                    {g.items.map(item => (
                      <option key={item.value} value={item.value}>{item.label}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
              {selectedCategory && SIM_CATEGORIES.includes(selectedCategory) && (
                <p className="mt-2 text-xs text-emerald-700 font-medium">
                  Terminal SIM — taxe forfaitaire applicable. Renseignez l&apos;IMEI ci-dessous.
                </p>
              )}
            </div>

            <Field label="Marque" name="itemBrand" placeholder="Samsung, Apple..." />
            <Field label="Modèle" name="itemModel" placeholder="Galaxy S24, MacBook Pro..." />
            <Field
              label={SIM_CATEGORIES.includes(selectedCategory) ? "IMEI *" : "IMEI"}
              name="itemImei"
              placeholder="354678901234567"
              required={SIM_CATEGORIES.includes(selectedCategory)}
            />
            <Field label="Numéro de série" name="itemSerial" placeholder="SN12345" />
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Usage *</label>
              <select name="itemUsage" required className={selectClass} defaultValue="PERSONAL">
                {USAGES.map(u => <option key={u.value} value={u.value}>{u.label}</option>)}
              </select>
            </div>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-700 disabled:opacity-50 text-white font-bold py-3.5 rounded-lg transition-colors"
      >
        {loading && <Loader2 className="w-5 h-5 animate-spin" />}
        {loading ? "Envoi en cours..." : "Soumettre ma déclaration"}
      </button>
    </form>
  );
}

const selectClass = "w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent";

function Field({
  label, name, placeholder, required, type = "text", className = "",
}: {
  label: string; name: string; placeholder?: string; required?: boolean; type?: string; className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
      />
    </div>
  );
}
