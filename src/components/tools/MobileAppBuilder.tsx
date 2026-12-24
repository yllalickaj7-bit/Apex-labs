import { useState } from 'react';
import { Bell, Check, CreditCard, MapPin, WifiOff } from 'lucide-react';
import { MOBILE_IMAGE, type LangCode } from '../../types/app';

const TEMPLATES = [
  { id: 'retail', label: { sq: 'Dyqan Retail', en: 'Retail Shop', de: 'Retail-Shop', it: 'Retail Shop', fr: 'Boutique', es: 'Tienda' }, base: 4200, accent: '#c026d3', items: ['Sneakers Pro · €89', 'Leather Bag · €120', 'Smart Watch · €210'] },
  { id: 'booking', label: { sq: 'Rezervim & Klinikë', en: 'Clinic & Booking', de: 'Klinik & Buchung', it: 'Clinica & Booking', fr: 'Clinique & RDV', es: 'Clínica & Citas' }, base: 3800, accent: '#7c3aed', items: ['Consultation · 10:30', 'Diagnostics · 12:00', 'Follow-up · 15:15'] },
  { id: 'delivery', label: { sq: 'Dërgesa Express', en: 'Express Delivery', de: 'Liefer-App', it: 'Delivery Express', fr: 'Livraison Express', es: 'Entrega Express' }, base: 5200, accent: '#6366f1', items: ['Order #482 · 12 min', 'Order #489 · Packed', 'Courier · Nearby'] },
];

const FEATURES = [
  { id: 'push', label: 'Push Notifications', price: 650, Icon: Bell },
  { id: 'pay', label: 'Apple Pay / Google Pay', price: 950, Icon: CreditCard },
  { id: 'maps', label: 'Live Maps & Tracking', price: 1100, Icon: MapPin },
  { id: 'offline', label: 'Offline Sync Mode', price: 800, Icon: WifiOff },
];

const LABELS: Record<LangCode, { title: string; template: string; modules: string; est: string; preview: string }> = {
  sq: { title: 'Ndërtues Aplikacioni Mobile & Parashikues Live', template: 'Zgjidhni modelin', modules: 'Modulet native', est: 'Vlerësimi i aplikacionit', preview: 'Parashikim live' },
  en: { title: 'Mobile App Builder & Live Preview', template: 'Choose template', modules: 'Native modules', est: 'App estimate', preview: 'Live preview' },
  de: { title: 'App-Builder & Live-Vorschau', template: 'Vorlage wählen', modules: 'Native Module', est: 'App-Schätzung', preview: 'Live-Vorschau' },
  it: { title: 'App Builder & Anteprima Live', template: 'Scegli modello', modules: 'Moduli nativi', est: 'Stima app', preview: 'Anteprima live' },
  fr: { title: 'App Builder & Aperçu Live', template: 'Choisir un modèle', modules: 'Modules natifs', est: 'Estimation app', preview: 'Aperçu live' },
  es: { title: 'App Builder & Vista en Vivo', template: 'Elegir plantilla', modules: 'Módulos nativos', est: 'Estimación app', preview: 'Vista en vivo' },
};

export function MobileAppBuilder({ lang }: { lang: LangCode }) {
  const t = LABELS[lang];
  const [tplId, setTplId] = useState('retail');
  const [selected, setSelected] = useState<string[]>(['push', 'pay']);

  const tpl = TEMPLATES.find((item) => item.id === tplId) ?? TEMPLATES[0];
  const total = tpl.base + FEATURES.filter((f) => selected.includes(f.id)).reduce((s, f) => s + f.price, 0);

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-6">
      <h3 className="font-display font-bold text-xl text-[#1e1b2e] dark:text-white">{t.title}</h3>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-5">
          <div>
            <p className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-2">{t.template}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {TEMPLATES.map((item) => {
                const active = item.id === tplId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTplId(item.id)}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#fdf4ff] dark:bg-[#2a173b] border-[#c026d3] text-[#1e1b2e] dark:text-white'
                        : 'bg-white dark:bg-[#131122] border-[#ede5ff] dark:border-[#272244] text-[#645e78] dark:text-[#a8a1c7]'
                    }`}
                  >
                    <div className="font-display font-bold text-sm">{item.label[lang]}</div>
                    <div className="font-mono-label text-xs text-[#c026d3] dark:text-[#f0abfc] mt-1 tabular-nums">
                      €{item.base.toLocaleString()}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-2">{t.modules}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FEATURES.map(({ id, label, price, Icon }) => {
                const active = selected.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggle(id)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#f5f0ff] dark:bg-[#241e44] border-[#c026d3] text-[#1e1b2e] dark:text-white'
                        : 'bg-white dark:bg-[#131122] border-[#ede5ff] dark:border-[#272244] text-[#645e78] dark:text-[#a8a1c7]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 text-sm font-medium">
                      <Icon className="w-4 h-4 text-[#c026d3] dark:text-[#f0abfc]" aria-hidden="true" />
                      {label}
                    </span>
                    <span className="flex items-center gap-2 font-mono-label text-xs tabular-nums">
                      +€{price}
                      {active && <Check className="w-3.5 h-3.5 text-[#c026d3]" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#c026d3] to-[#7c3aed] text-white flex flex-col justify-center">
              <div className="font-mono-label text-xs uppercase text-white/80">{t.est}</div>
              <div className="font-display font-extrabold text-4xl tabular-nums mt-1">€{total.toLocaleString()}</div>
              <div className="text-xs text-white/85 mt-1">iOS + Android · App Store & Play Store</div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#e9d5ff] dark:border-[#2d2750] h-36 sm:h-auto">
              <img
                src={MOBILE_IMAGE}
                alt="Apex Mobile Hardware Showcase"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Live Interactive Smartphone Preview */}
        <div className="mx-auto w-full max-w-[260px]">
          <div className="rounded-[34px] p-2.5 bg-[#120f24] shadow-xl border border-[#2d2750]">
            <div className="w-20 h-4 bg-black rounded-full mx-auto mb-2" />
            <div className="rounded-[24px] overflow-hidden bg-white dark:bg-[#0e0c1a] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-sm text-[#1e1b2e] dark:text-white">
                  {tpl.label[lang]}
                </span>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: tpl.accent }} />
              </div>

              <div className="space-y-2">
                {tpl.items.map((item) => (
                  <div
                    key={item}
                    className="p-3 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] text-xs font-medium text-[#1e1b2e] dark:text-[#e9e4ff]"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {selected.map((id) => (
                  <span
                    key={id}
                    className="px-2 py-0.5 rounded-full text-[10px] font-mono-label text-white"
                    style={{ backgroundColor: tpl.accent }}
                  >
                    {id.toUpperCase()}
                  </span>
                ))}
              </div>

              <div
                className="w-full py-2.5 rounded-xl text-center text-white text-xs font-semibold"
                style={{ backgroundColor: tpl.accent }}
              >
                {t.preview}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
