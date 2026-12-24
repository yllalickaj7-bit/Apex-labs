import { useState } from 'react';
import type { LangCode } from '../../types/app';

const PLATFORMS = [
  { id: 'meta', label: 'Meta Ads', cpm: 4.5, ctr: 0.019, cvr: 0.065, color: '#9333ea' },
  { id: 'tiktok', label: 'TikTok Ads', cpm: 3.1, ctr: 0.016, cvr: 0.048, color: '#d946ef' },
  { id: 'linkedin', label: 'LinkedIn Ads', cpm: 16.5, ctr: 0.009, cvr: 0.095, color: '#6366f1' },
  { id: 'google', label: 'Google Search', cpm: 11.2, ctr: 0.032, cvr: 0.088, color: '#7c3aed' },
];

const LABELS: Record<LangCode, { title: string; budget: string; platforms: string; reach: string; clicks: string; leads: string; roas: string; calendar: string }> = {
  sq: { title: 'Simulator i Buxhetit & ROAS', budget: 'Buxheti mujor reklamues', platforms: 'Platformat aktive', reach: 'Shikime të pritshme', clicks: 'Klikime', leads: 'Lead-e / Porosi', roas: 'Kthimi (ROAS)', calendar: 'Kalendari javor i përmbajtjes' },
  en: { title: 'Ad Budget & ROAS Simulator', budget: 'Monthly ad budget', platforms: 'Active platforms', reach: 'Est. impressions', clicks: 'Clicks', leads: 'Est. leads', roas: 'Projected ROAS', calendar: 'Weekly content cadence' },
  de: { title: 'Budget- & ROAS-Simulator', budget: 'Monatliches Werbebudget', platforms: 'Aktive Plattformen', reach: 'Reichweite', clicks: 'Klicks', leads: 'Anfragen', roas: 'Erwarteter ROAS', calendar: 'Wöchentlicher Content-Plan' },
  it: { title: 'Simulatore Budget & ROAS', budget: 'Budget pubblicitario mensile', platforms: 'Piattaforme attive', reach: 'Copertura stimata', clicks: 'Clic', leads: 'Lead stimati', roas: 'ROAS stimato', calendar: 'Piano editoriale settimanale' },
  fr: { title: 'Simulateur Budget & ROAS', budget: 'Budget pub mensuel', platforms: 'Plateformes actives', reach: 'Impressions est.', clicks: 'Clics', leads: 'Leads est.', roas: 'ROAS prévu', calendar: 'Cadence hebdomadaire' },
  es: { title: 'Simulador de Presupuesto & ROAS', budget: 'Presupuesto mensual', platforms: 'Plataformas activas', reach: 'Alcance est.', clicks: 'Clics', leads: 'Leads est.', roas: 'ROAS previsto', calendar: 'Calendario semanal' },
};

const CALENDAR = [
  { day: 'Mon', type: 'Carousel', topic: 'Case Study / Before & After' },
  { day: 'Wed', type: 'Short Video', topic: 'Product Demo Reel (30s)' },
  { day: 'Fri', type: 'Lead Ad', topic: 'Offer & Conversion CTA' },
  { day: 'Sun', type: 'Story Poll', topic: 'Community Q&A' },
];

export function MediaRoiSimulator({ lang }: { lang: LangCode }) {
  const t = LABELS[lang];
  const [budget, setBudget] = useState(3500);
  const [selected, setSelected] = useState<string[]>(['meta', 'google']);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const activeList = PLATFORMS.filter((p) => selected.includes(p.id));
  const perPlatform = budget / activeList.length;
  const impressions = Math.round(activeList.reduce((s, p) => s + (perPlatform / p.cpm) * 1000, 0));
  const clicks = Math.round(activeList.reduce((s, p) => s + ((perPlatform / p.cpm) * 1000) * p.ctr, 0));
  const leads = Math.max(1, Math.round(activeList.reduce((s, p) => s + ((perPlatform / p.cpm) * 1000) * p.ctr * p.cvr, 0)));
  const avgOrder = 145;
  const roas = ((leads * avgOrder) / budget).toFixed(1);

  return (
    <div className="space-y-6">
      <h3 className="font-display font-bold text-xl text-[#1e1b2e] dark:text-white">{t.title}</h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-5">
          <div className="p-5 rounded-2xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-[#645e78] dark:text-[#a8a1c7]">{t.budget}</span>
              <span className="font-display font-extrabold text-2xl text-[#9333ea] dark:text-[#e879f9] tabular-nums">
                €{budget.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={500}
              max={25000}
              step={250}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full apex-range"
            />
          </div>

          <div>
            <p className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-2">{t.platforms}</p>
            <div className="grid grid-cols-2 gap-3">
              {PLATFORMS.map((p) => {
                const active = selected.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => toggle(p.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#fdf4ff] dark:bg-[#2a173b] border-[#d946ef] text-[#1e1b2e] dark:text-white'
                        : 'bg-white dark:bg-[#131122] border-[#ede5ff] dark:border-[#272244] text-[#645e78] dark:text-[#a8a1c7]'
                    }`}
                  >
                    <div className="font-display font-bold text-sm">{p.label}</div>
                    <div className="font-mono-label text-[11px] text-[#9333ea] dark:text-[#e879f9] mt-0.5 tabular-nums">
                      CPM €{p.cpm.toFixed(1)} · CTR {(p.ctr * 100).toFixed(1)}%
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750]">
              <div className="text-xs text-[#645e78] dark:text-[#a8a1c7]">{t.reach}</div>
              <div className="font-display font-extrabold text-2xl text-[#1e1b2e] dark:text-white tabular-nums mt-1">
                {impressions.toLocaleString()}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#fdf4ff] dark:bg-[#241634] border border-[#f5d0fe] dark:border-[#4a225f]">
              <div className="text-xs text-[#645e78] dark:text-[#a8a1c7]">{t.clicks}</div>
              <div className="font-display font-extrabold text-2xl text-[#1e1b2e] dark:text-white tabular-nums mt-1">
                {clicks.toLocaleString()}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#eef2ff] dark:bg-[#191d3a] border border-[#c7d2fe] dark:border-[#313870]">
              <div className="text-xs text-[#645e78] dark:text-[#a8a1c7]">{t.leads}</div>
              <div className="font-display font-extrabold text-2xl text-[#1e1b2e] dark:text-white tabular-nums mt-1">
                {leads.toLocaleString()}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#9333ea] to-[#d946ef] text-white">
              <div className="text-xs text-white/85">{t.roas}</div>
              <div className="font-display font-extrabold text-2xl tabular-nums mt-1">{roas}×</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#131122] border border-[#ede5ff] dark:border-[#272244]">
            <p className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-3">{t.calendar}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CALENDAR.map((slot) => (
                <div key={slot.day} className="p-2.5 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730]">
                  <div className="font-mono-label text-[10px] font-bold text-[#9333ea] dark:text-[#e879f9]">{slot.day} · {slot.type}</div>
                  <div className="text-xs text-[#1e1b2e] dark:text-[#e9e4ff] mt-1 leading-snug">{slot.topic}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
