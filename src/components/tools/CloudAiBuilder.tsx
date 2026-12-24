import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CLOUD_IMAGE, type LangCode } from '../../types/app';

const WORKFLOWS = [
  {
    id: 'support',
    name: { sq: 'Agjent AI Mbështetjeje', en: 'AI Support Triage', de: 'KI-Support-Agent', it: 'Agente AI Supporto', fr: 'Agent IA Support', es: 'Agente IA Soporte' },
    minsPerItem: 6,
    nodes: ['Email / Chat', 'AI Intent Classifier', '6-Lang Reply Draft', 'CRM Ticket Sync'],
  },
  {
    id: 'ocr',
    name: { sq: 'OCR & Fatura Automatike', en: 'Invoice OCR Pipeline', de: 'Rechnungs-OCR', it: 'OCR Fatture', fr: 'OCR Factures', es: 'OCR Facturas' },
    minsPerItem: 9,
    nodes: ['PDF / Photo Upload', 'OCR Data Extractor', 'VAT Validation', 'ERP & Fiscal API'],
  },
  {
    id: 'leads',
    name: { sq: 'Kualifikim Automatik Lead-esh', en: 'Lead Qualification Flow', de: 'Lead-Qualifizierung', it: 'Qualifica Lead', fr: 'Qualification Leads', es: 'Calificación Leads' },
    minsPerItem: 5,
    nodes: ['Web Form / Meta', 'AI Scoring Rules', 'Auto Calendar Link', 'Sales Pipeline'],
  },
];

const LABELS: Record<LangCode, { title: string; volume: string; rate: string; hours: string; savings: string; flow: string }> = {
  sq: { title: 'Ndërtues i Automatizimeve AI & Llogaritës Kursimi', volume: 'Volumi mujor (raste / fatura)', rate: 'Kosto mesatare / orë (€)', hours: 'Orë të kursyera / muaj', savings: 'Kursim vjetor i vlerësuar', flow: 'Rrjedha aktive e automatizimit' },
  en: { title: 'AI Automation Builder & Savings Calculator', volume: 'Monthly volume (tickets / docs)', rate: 'Avg. hourly cost (€)', hours: 'Hours saved / month', savings: 'Est. annual savings', flow: 'Active automation pipeline' },
  de: { title: 'KI-Automatisierung & Einsparungsrechner', volume: 'Monatliches Volumen', rate: 'Stundensatz (€)', hours: 'Gesparte Std. / Monat', savings: 'Jährliche Ersparnis', flow: 'Aktiver Workflow' },
  it: { title: 'Automazione AI & Calcolo Risparmio', volume: 'Volume mensile', rate: 'Costo orario (€)', hours: 'Ore risparmiate / mese', savings: 'Risparmio annuo stimato', flow: 'Flusso attivo' },
  fr: { title: 'Automatisation IA & Calcul d’Économies', volume: 'Volume mensuel', rate: 'Coût horaire (€)', hours: 'Heures gagnées / mois', savings: 'Économie annuelle est.', flow: 'Flux actif' },
  es: { title: 'Automatización IA & Calculadora de Ahorro', volume: 'Volumen mensual', rate: 'Coste por hora (€)', hours: 'Horas ahorradas / mes', savings: 'Ahorro anual estimado', flow: 'Flujo activo' },
};

export function CloudAiBuilder({ lang }: { lang: LangCode }) {
  const t = LABELS[lang];
  const [wfId, setWfId] = useState('support');
  const [volume, setVolume] = useState(650);
  const [hourlyRate, setHourlyRate] = useState(28);

  const wf = WORKFLOWS.find((w) => w.id === wfId) ?? WORKFLOWS[0];
  const hoursSaved = Math.round((volume * wf.minsPerItem * 0.72) / 60);
  const annualSavings = hoursSaved * hourlyRate * 12;

  return (
    <div className="space-y-6">
      <h3 className="font-display font-bold text-xl text-[#1e1b2e] dark:text-white">{t.title}</h3>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <div className="lg:col-span-2 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {WORKFLOWS.map((item) => {
              const active = item.id === wfId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setWfId(item.id)}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-[#eef2ff] dark:bg-[#1e1e48] border-[#4f46e5] text-[#1e1b2e] dark:text-white shadow-sm'
                      : 'bg-white dark:bg-[#131122] border-[#ede5ff] dark:border-[#272244] text-[#645e78] dark:text-[#a8a1c7]'
                  }`}
                >
                  <div className="font-display font-bold text-sm">{item.name[lang]}</div>
                  <div className="font-mono-label text-[11px] text-[#4f46e5] dark:text-[#a5b4fc] mt-1 tabular-nums">
                    ~{item.minsPerItem} min / unit
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-5 rounded-2xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750]">
            <div className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-3">{t.flow}</div>
            <div className="flex flex-wrap items-center gap-2">
              {wf.nodes.map((node, idx) => (
                <div key={node} className="flex items-center gap-2">
                  <div className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#0e0c1a] border border-[#c7d2fe] dark:border-[#3730a3] text-xs font-semibold text-[#1e1b2e] dark:text-white">
                    {node}
                  </div>
                  {idx < wf.nodes.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-[#7c3aed] shrink-0" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white dark:bg-[#131122] border border-[#ede5ff] dark:border-[#272244]">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-[#645e78] dark:text-[#a8a1c7]">{t.volume}</span>
                <span className="font-mono-label font-bold text-[#4f46e5] dark:text-[#a5b4fc] tabular-nums">{volume}</span>
              </div>
              <input
                type="range"
                min={100}
                max={3000}
                step={50}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full apex-range"
              />
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-[#131122] border border-[#ede5ff] dark:border-[#272244]">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-[#645e78] dark:text-[#a8a1c7]">{t.rate}</span>
                <span className="font-mono-label font-bold text-[#4f46e5] dark:text-[#a5b4fc] tabular-nums">€{hourlyRate}</span>
              </div>
              <input
                type="range"
                min={10}
                max={95}
                step={2}
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full apex-range"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#eef2ff] dark:bg-[#191d3a] border border-[#c7d2fe] dark:border-[#313870]">
              <div className="text-xs text-[#645e78] dark:text-[#a8a1c7]">{t.hours}</div>
              <div className="font-display font-extrabold text-3xl text-[#1e1b2e] dark:text-white tabular-nums mt-1">
                {hoursSaved} h
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#4f46e5] to-[#7c3aed] text-white">
              <div className="text-xs text-white/85">{t.savings}</div>
              <div className="font-display font-extrabold text-3xl tabular-nums mt-1">
                €{annualSavings.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-[#e9d5ff] dark:border-[#2d2750] relative min-h-[240px] bg-[#131122]">
          <img
            src={CLOUD_IMAGE}
            alt="Apex Cloud & AI Infrastructure"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a14]/90 via-[#0b0a14]/30 to-transparent flex flex-col justify-end p-5 text-white">
            <span className="font-mono-label text-[11px] uppercase text-[#c4b5fd]">EU Cloud · ISO 27001</span>
            <p className="font-display font-bold text-lg mt-1">{wf.name[lang]}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
