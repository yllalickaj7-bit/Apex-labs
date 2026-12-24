import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import type { LangCode } from '../../types/app';

type Stage = 'Lead' | 'Proposal' | 'Negotiation' | 'Won';

interface Deal {
  id: string;
  company: string;
  service: string;
  value: number;
  stage: Stage;
}

const STAGES: Stage[] = ['Lead', 'Proposal', 'Negotiation', 'Won'];
const STORAGE_KEY = 'apex_crm_deals_v1';

const SEED_DEALS: Deal[] = [
  { id: 'd1', company: 'Nora Commerce', service: 'Webora + Booking', value: 6400, stage: 'Won' },
  { id: 'd2', company: 'AlbLogistik', service: 'Apex Fiskalizimi', value: 4200, stage: 'Negotiation' },
  { id: 'd3', company: 'Klinika Medika', service: 'Apex Media + CRM', value: 8900, stage: 'Proposal' },
  { id: 'd4', company: 'EuroRetail Group', service: 'Apex Mobile', value: 12500, stage: 'Lead' },
  { id: 'd5', company: 'Drita Energy', service: 'Apex Cloud & AI', value: 9800, stage: 'Won' },
  { id: 'd6', company: 'Hotel Riviera', service: 'Booking & Pay', value: 3600, stage: 'Negotiation' },
];

const LABELS: Record<LangCode, { title: string; pipeline: string; won: string; winRate: string; search: string; all: string; move: string; chart: string }> = {
  sq: { title: 'Dashboard Shitjesh & Pipeline CRM', pipeline: 'Vlera totale', won: 'Fitore (Won)', winRate: 'Norma e suksesit', search: 'Kërko kompani...', all: 'Të gjitha', move: 'Avanco fazën', chart: 'Ecuria e të ardhurave' },
  en: { title: 'Sales Dashboard & CRM Pipeline', pipeline: 'Total pipeline', won: 'Closed won', winRate: 'Win rate', search: 'Search company...', all: 'All', move: 'Advance stage', chart: 'Revenue trend' },
  de: { title: 'Vertriebs-Dashboard & CRM-Pipeline', pipeline: 'Pipeline-Wert', won: 'Gewonnen', winRate: 'Abschlussquote', search: 'Firma suchen...', all: 'Alle', move: 'Nächste Phase', chart: 'Umsatzverlauf' },
  it: { title: 'Dashboard Vendite & Pipeline CRM', pipeline: 'Valore pipeline', won: 'Vinte', winRate: 'Tasso di chiusura', search: 'Cerca azienda...', all: 'Tutte', move: 'Avanza fase', chart: 'Andamento ricavi' },
  fr: { title: 'Tableau de Bord Ventes & CRM', pipeline: 'Pipeline total', won: 'Gagnés', winRate: 'Taux de gain', search: 'Rechercher...', all: 'Toutes', move: 'Avancer', chart: 'Revenus' },
  es: { title: 'Panel de Ventas & Pipeline CRM', pipeline: 'Valor pipeline', won: 'Ganados', winRate: 'Tasa cierre', search: 'Buscar empresa...', all: 'Todas', move: 'Avanzar etapa', chart: 'Tendencia ingresos' },
};

const MONTHLY_BARS = [
  { label: 'Jul', value: 18 },
  { label: 'Aug', value: 24 },
  { label: 'Sep', value: 21 },
  { label: 'Oct', value: 31 },
  { label: 'Nov', value: 38 },
  { label: 'Dec', value: 46 },
];

const QUARTERLY_BARS = [
  { label: 'Q1', value: 42 },
  { label: 'Q2', value: 58 },
  { label: 'Q3', value: 63 },
  { label: 'Q4', value: 115 },
];

export function CrmPipelineTool({ lang }: { lang: LangCode }) {
  const t = LABELS[lang];
  const [deals, setDeals] = useState<Deal[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : SEED_DEALS;
    } catch {
      return SEED_DEALS;
    }
  });
  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<'All' | Stage>('All');
  const [period, setPeriod] = useState<'monthly' | 'quarterly'>('monthly');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(deals));
    } catch {
      // ignore
    }
  }, [deals]);

  const filtered = useMemo(
    () =>
      deals.filter((d) => {
        const matchesStage = stageFilter === 'All' || d.stage === stageFilter;
        const matchesQuery =
          !query.trim() ||
          d.company.toLowerCase().includes(query.toLowerCase()) ||
          d.service.toLowerCase().includes(query.toLowerCase());
        return matchesStage && matchesQuery;
      }),
    [deals, stageFilter, query]
  );

  const totalValue = deals.reduce((s, d) => s + d.value, 0);
  const wonValue = deals.filter((d) => d.stage === 'Won').reduce((s, d) => s + d.value, 0);
  const winRate = deals.length ? Math.round((deals.filter((d) => d.stage === 'Won').length / deals.length) * 100) : 0;

  const advanceStage = (id: string) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const nextIdx = (STAGES.indexOf(d.stage) + 1) % STAGES.length;
        return { ...d, stage: STAGES[nextIdx] };
      })
    );
  };

  const bars = period === 'monthly' ? MONTHLY_BARS : QUARTERLY_BARS;
  const maxBar = Math.max(...bars.map((b) => b.value));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display font-bold text-xl text-[#1e1b2e] dark:text-white">{t.title}</h3>
        <div className="relative">
          <Search className="w-4 h-4 text-[#645e78] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search}
            className="pl-9 pr-3.5 py-2 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-[#1e1b2e] dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750]">
          <div className="text-xs text-[#645e78] dark:text-[#a8a1c7]">{t.pipeline}</div>
          <div className="font-display font-extrabold text-3xl text-[#1e1b2e] dark:text-white tabular-nums mt-1">
            €{totalValue.toLocaleString()}
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-[#eef2ff] dark:bg-[#191d3a] border border-[#c7d2fe] dark:border-[#313870]">
          <div className="text-xs text-[#645e78] dark:text-[#a8a1c7]">{t.won}</div>
          <div className="font-display font-extrabold text-3xl text-[#4f46e5] dark:text-[#a5b4fc] tabular-nums mt-1">
            €{wonValue.toLocaleString()}
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-gradient-to-br from-[#4338ca] to-[#7c3aed] text-white">
          <div className="text-xs text-white/85">{t.winRate}</div>
          <div className="font-display font-extrabold text-3xl tabular-nums mt-1">{winRate}%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <div className="flex flex-wrap gap-2">
            {(['All', ...STAGES] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStageFilter(st)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  stageFilter === st
                    ? 'bg-[#6366f1] text-white'
                    : 'bg-[#f5f0ff] dark:bg-[#1a1730] text-[#645e78] dark:text-[#a8a1c7]'
                }`}
              >
                {st === 'All' ? t.all : st}
              </button>
            ))}
          </div>

          <div className="divide-y divide-[#ede5ff] dark:divide-[#272244] rounded-2xl border border-[#ede5ff] dark:border-[#272244] overflow-hidden">
            {filtered.map((deal) => (
              <div
                key={deal.id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 bg-white dark:bg-[#131122]"
              >
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm text-[#1e1b2e] dark:text-white">{deal.company}</div>
                  <div className="text-xs text-[#645e78] dark:text-[#a8a1c7]">{deal.service}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono-label text-sm font-bold text-[#1e1b2e] dark:text-white tabular-nums">
                    €{deal.value.toLocaleString()}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full font-mono-label text-[11px] font-medium ${
                      deal.stage === 'Won'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-[#eef2ff] text-[#4f46e5] dark:bg-[#1e1e48] dark:text-[#a5b4fc]'
                    }`}
                  >
                    {deal.stage}
                  </span>
                  <button
                    type="button"
                    onClick={() => advanceStage(deal.id)}
                    title={t.move}
                    aria-label={t.move}
                    className="p-1.5 rounded-lg bg-[#f5f0ff] dark:bg-[#1a1730] text-[#6366f1] hover:bg-[#e9d5ff] dark:hover:bg-[#2d2750] cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl p-5 bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display font-bold text-sm text-[#1e1b2e] dark:text-white">{t.chart}</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setPeriod('monthly')}
                className={`px-2 py-1 rounded text-[11px] font-mono-label cursor-pointer ${
                  period === 'monthly' ? 'bg-[#6366f1] text-white' : 'text-[#645e78] dark:text-[#a8a1c7]'
                }`}
              >
                6M
              </button>
              <button
                type="button"
                onClick={() => setPeriod('quarterly')}
                className={`px-2 py-1 rounded text-[11px] font-mono-label cursor-pointer ${
                  period === 'quarterly' ? 'bg-[#6366f1] text-white' : 'text-[#645e78] dark:text-[#a8a1c7]'
                }`}
              >
                Q
              </button>
            </div>
          </div>

          <div className="h-44 flex items-end justify-between gap-2 pt-4">
            {bars.map((bar) => (
              <div key={bar.label} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <span className="font-mono-label text-[10px] text-[#645e78] dark:text-[#a8a1c7] tabular-nums">
                  {bar.value}k
                </span>
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-[#6366f1] to-[#c084fc] transition-all duration-300"
                  style={{ height: `${Math.max(12, Math.round((bar.value / maxBar) * 100))}%` }}
                />
                <span className="font-mono-label text-[10px] text-[#645e78] dark:text-[#a8a1c7]">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
