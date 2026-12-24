import { useState } from 'react';
import { Check, Monitor, Smartphone } from 'lucide-react';
import type { LangCode } from '../../types/app';

interface WeboraConfiguratorProps {
  lang: LangCode;
  onAddToBundle: () => void;
}

const SITE_TYPES = [
  { id: 'corporate', label: { sq: 'Uebsajt Korporativ', en: 'Corporate Site', de: 'Unternehmenswebsite', it: 'Sito Aziendale', fr: 'Site Corporate', es: 'Web Corporativa' }, base: 1400, weeks: 3 },
  { id: 'b2b', label: { sq: 'Portal B2B', en: 'B2B Portal', de: 'B2B-Portal', it: 'Portale B2B', fr: 'Portail B2B', es: 'Portal B2B' }, base: 2800, weeks: 5 },
  { id: 'ecommerce', label: { sq: 'Dyqan E-Commerce', en: 'E-Commerce Store', de: 'Online-Shop', it: 'E-Commerce', fr: 'Boutique E-Commerce', es: 'Tienda Online' }, base: 3400, weeks: 6 },
];

const ADDONS = [
  { id: 'cms', label: { sq: 'Panel CMS', en: 'Headless CMS', de: 'CMS-Panel', it: 'CMS Panel', fr: 'CMS Panel', es: 'Panel CMS' }, price: 450, weeks: 1 },
  { id: 'erp', label: { sq: 'Lidhje ERP/API', en: 'ERP/API Sync', de: 'ERP/API-Sync', it: 'Sync ERP/API', fr: 'Sync ERP/API', es: 'Sync ERP/API' }, price: 900, weeks: 2 },
  { id: 'fiscal', label: { sq: 'Fiskalizim & Pagesa', en: 'Payments & Tax', de: 'Zahlung & Steuer', it: 'Pagamenti & Fiscale', fr: 'Paiement & Fiscal', es: 'Pagos & Fiscal' }, price: 650, weeks: 1 },
  { id: 'seo', label: { sq: 'SEO Teknik Pro', en: 'Technical SEO', de: 'Technisches SEO', it: 'SEO Tecnico', fr: 'SEO Technique', es: 'SEO Técnico' }, price: 400, weeks: 0 },
];

const LABELS: Record<LangCode, { heading: string; type: string; pages: string; langs: string; extras: string; est: string; time: string; weeks: string; cta: string; speed: string }> = {
  sq: { heading: 'Konfigurator i Projektit Web', type: 'Lloji i platformës', pages: 'Numri i faqeve', langs: 'Gjuhë aktive', extras: 'Integrime shtesë', est: 'Vlerësimi total', time: 'Koha e dorëzimit', weeks: 'javë', cta: 'Shto në paketë', speed: 'Parashikim shpejtësie' },
  en: { heading: 'Web Project Configurator', type: 'Platform type', pages: 'Number of pages', langs: 'Active languages', extras: 'Add-on integrations', est: 'Estimated total', time: 'Delivery timeline', weeks: 'weeks', cta: 'Add to bundle', speed: 'Performance preview' },
  de: { heading: 'Web-Projekt-Konfigurator', type: 'Plattformtyp', pages: 'Seitenanzahl', langs: 'Aktive Sprachen', extras: 'Zusätzliche Integrationen', est: 'Geschätzter Gesamtpreis', time: 'Lieferzeit', weeks: 'Wochen', cta: 'Zum Paket hinzufügen', speed: 'Performance-Vorschau' },
  it: { heading: 'Configuratore Progetto Web', type: 'Tipo di piattaforma', pages: 'Numero di pagine', langs: 'Lingue attive', extras: 'Integrazioni extra', est: 'Totale stimato', time: 'Tempi di consegna', weeks: 'settimane', cta: 'Aggiungi al pacchetto', speed: 'Anteprima prestazioni' },
  fr: { heading: 'Configurateur Projet Web', type: 'Type de plateforme', pages: 'Nombre de pages', langs: 'Langues actives', extras: 'Intégrations supplémentaires', est: 'Estimation totale', time: 'Délai de livraison', weeks: 'semaines', cta: 'Ajouter au pack', speed: 'Aperçu performance' },
  es: { heading: 'Configurador Proyecto Web', type: 'Tipo de plataforma', pages: 'Número de páginas', langs: 'Idiomas activos', extras: 'Integraciones extra', est: 'Total estimado', time: 'Plazo de entrega', weeks: 'semanas', cta: 'Añadir al pack', speed: 'Vista de rendimiento' },
};

export function WeboraConfigurator({ lang, onAddToBundle }: WeboraConfiguratorProps) {
  const [siteType, setSiteType] = useState('b2b');
  const [pages, setPages] = useState(8);
  const [langs, setLangs] = useState(3);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['cms', 'erp']);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const t = LABELS[lang];

  const baseObj = SITE_TYPES.find((s) => s.id === siteType) ?? SITE_TYPES[0];
  const addonsCost = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce((sum, a) => sum + a.price, 0);
  const addonsWeeks = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce((sum, a) => sum + a.weeks, 0);
  const totalCost = baseObj.base + (pages - 4) * 140 + (langs - 1) * 320 + addonsCost;
  const totalWeeks = baseObj.weeks + (pages > 12 ? 1 : 0) + (langs > 3 ? 1 : 0) + addonsWeeks;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display font-bold text-xl text-[#1e1b2e] dark:text-white">{t.heading}</h3>
        <div className="inline-flex items-center p-1 rounded-xl bg-[#f5f0ff] dark:bg-[#1e1a36] border border-[#e9d5ff] dark:border-[#2e2852]">
          <button
            type="button"
            onClick={() => setPreviewDevice('desktop')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              previewDevice === 'desktop'
                ? 'bg-white dark:bg-[#7c3aed] text-[#7c3aed] dark:text-white shadow-sm'
                : 'text-[#645e78] dark:text-[#a8a1c7]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setPreviewDevice('mobile')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              previewDevice === 'mobile'
                ? 'bg-white dark:bg-[#7c3aed] text-[#7c3aed] dark:text-white shadow-sm'
                : 'text-[#645e78] dark:text-[#a8a1c7]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mobile</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div>
            <p className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-2">{t.type}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SITE_TYPES.map((item) => {
                const active = item.id === siteType;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSiteType(item.id)}
                    className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#f5f0ff] dark:bg-[#231d42] border-[#7c3aed] text-[#1e1b2e] dark:text-white shadow-sm'
                        : 'bg-white dark:bg-[#131122] border-[#ede5ff] dark:border-[#272244] text-[#645e78] dark:text-[#b4aed1] hover:border-[#c4b5fd]'
                    }`}
                  >
                    <div className="font-display font-bold text-sm">{item.label[lang]}</div>
                    <div className="font-mono-label text-xs text-[#7c3aed] dark:text-[#c4b5fd] mt-1 tabular-nums">
                      €{item.base.toLocaleString()}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-4 rounded-2xl bg-[#f5f0ff]/70 dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750]">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-[#645e78] dark:text-[#a8a1c7] font-medium">{t.pages}</span>
                <span className="font-mono-label font-semibold text-[#7c3aed] dark:text-[#c4b5fd] tabular-nums">{pages}</span>
              </div>
              <input
                type="range"
                min={4}
                max={30}
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                className="w-full apex-range"
              />
            </div>

            <div className="p-4 rounded-2xl bg-[#f5f0ff]/70 dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750]">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-[#645e78] dark:text-[#a8a1c7] font-medium">{t.langs}</span>
                <span className="font-mono-label font-semibold text-[#7c3aed] dark:text-[#c4b5fd] tabular-nums">{langs}</span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                value={langs}
                onChange={(e) => setLangs(Number(e.target.value))}
                className="w-full apex-range"
              />
            </div>
          </div>

          <div>
            <p className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-2">{t.extras}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ADDONS.map((addon) => {
                const active = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl border text-sm transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#f5f0ff] dark:bg-[#241e44] border-[#7c3aed] text-[#1e1b2e] dark:text-white'
                        : 'bg-white dark:bg-[#131122] border-[#ede5ff] dark:border-[#272244] text-[#645e78] dark:text-[#b4aed1]'
                    }`}
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center border ${
                          active ? 'bg-[#7c3aed] border-[#7c3aed] text-white' : 'border-[#c4b5fd] dark:border-[#4b4278]'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" aria-hidden="true" />}
                      </span>
                      {addon.label[lang]}
                    </span>
                    <span className="font-mono-label text-xs text-[#7c3aed] dark:text-[#c4b5fd] tabular-nums">
                      +€{addon.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="rounded-2xl p-6 bg-gradient-to-br from-[#7c3aed] via-[#6d28d9] to-[#4f46e5] text-white flex flex-col justify-between gap-5">
          <div>
            <p className="font-mono-label text-xs uppercase text-white/80 mb-1">{t.est}</p>
            <div className="font-display font-extrabold text-4xl tabular-nums tracking-tight">
              €{totalCost.toLocaleString()}
            </div>
            <p className="text-sm text-white/85 mt-1">
              {t.time}: <strong className="tabular-nums">{totalWeeks} {t.weeks}</strong>
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/12 backdrop-blur-sm space-y-2.5">
            <div className="text-xs font-mono-label uppercase text-white/80">
              {t.speed} · {previewDevice === 'desktop' ? 'Desktop' : 'Mobile'}
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="font-display font-bold text-xl tabular-nums">
                  {previewDevice === 'desktop' ? '99' : '96'}
                </div>
                <div className="text-[11px] text-white/75">Score</div>
              </div>
              <div>
                <div className="font-display font-bold text-xl tabular-nums">
                  {previewDevice === 'desktop' ? '0.6s' : '0.9s'}
                </div>
                <div className="text-[11px] text-white/75">LCP</div>
              </div>
              <div>
                <div className="font-display font-bold text-xl tabular-nums">100</div>
                <div className="text-[11px] text-white/75">SEO</div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onAddToBundle}
            className="w-full py-3 px-4 rounded-xl bg-white text-[#7c3aed] font-semibold text-sm hover:bg-[#f5f0ff] transition-colors cursor-pointer"
          >
            {t.cta} →
          </button>
        </div>
      </div>
    </div>
  );
}
