import { useState } from 'react';
import { Check, Download, ShieldCheck } from 'lucide-react';
import type { LangCode } from '../../types/app';

const CHECKS = [
  { id: 'ssl', label: 'HTTPS / TLS 1.3 & HSTS active', weight: 15, category: 'Security' },
  { id: 'mfa', label: 'MFA enforced on admin & cloud accounts', weight: 15, category: 'Security' },
  { id: 'spf', label: 'SPF, DKIM & DMARC email protection', weight: 10, category: 'Security' },
  { id: 'backup', label: 'Automated daily encrypted backups', weight: 15, category: 'Security' },
  { id: 'gdpr', label: 'Cookie consent & GDPR privacy policy', weight: 10, category: 'Compliance' },
  { id: 'cwv', label: 'Core Web Vitals LCP < 1.5s', weight: 15, category: 'SEO' },
  { id: 'schema', label: 'Schema.org JSON-LD & OpenGraph tags', weight: 10, category: 'SEO' },
  { id: 'sitemap', label: 'XML Sitemap & clean robots.txt', weight: 10, category: 'SEO' },
];

const LABELS: Record<LangCode, { title: string; score: string; exportBtn: string; strong: string; medium: string; critical: string; todo: string }> = {
  sq: { title: 'Auditues Interaktiv i Sigurisë & SEO-së', score: 'Vlerësimi i gatishmërisë', exportBtn: 'Shkarko raportin (.json)', strong: 'Nivel i fortë', medium: 'Kërkon përmirësime', critical: 'Rrezik i lartë', todo: 'Për t’u rregulluar me prioritet' },
  en: { title: 'Interactive Security & SEO Auditor', score: 'Readiness score', exportBtn: 'Download report (.json)', strong: 'Strong posture', medium: 'Needs hardening', critical: 'High risk', todo: 'Priority remediation list' },
  de: { title: 'Interaktiver Sicherheits- & SEO-Auditor', score: 'Reifegrad-Score', exportBtn: 'Bericht laden (.json)', strong: 'Stark geschützt', medium: 'Optimierung nötig', critical: 'Hohes Risiko', todo: 'Prioritäre Maßnahmen' },
  it: { title: 'Audit Interattivo Sicurezza & SEO', score: 'Punteggio di maturità', exportBtn: 'Scarica report (.json)', strong: 'Livello elevato', medium: 'Da rafforzare', critical: 'Rischio alto', todo: 'Azioni prioritarie' },
  fr: { title: 'Audit Interactif Sécurité & SEO', score: 'Score de maturité', exportBtn: 'Télécharger (.json)', strong: 'Niveau élevé', medium: 'À renforcer', critical: 'Risque élevé', todo: 'Priorités à corriger' },
  es: { title: 'Auditor Interactivo Seguridad & SEO', score: 'Puntuación actual', exportBtn: 'Descargar (.json)', strong: 'Nivel sólido', medium: 'Requiere mejoras', critical: 'Riesgo alto', todo: 'Acciones prioritarias' },
};

export function CyberSeoAuditTool({ lang }: { lang: LangCode }) {
  const t = LABELS[lang];
  const [checked, setChecked] = useState<string[]>(['ssl', 'backup', 'cwv', 'sitemap']);

  const toggle = (id: string) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const score = CHECKS.filter((c) => checked.includes(c.id)).reduce((s, c) => s + c.weight, 0);
  const missing = CHECKS.filter((c) => !checked.includes(c.id));
  const statusLabel = score >= 80 ? t.strong : score >= 50 ? t.medium : t.critical;
  const ringColor = score >= 80 ? '#10b981' : score >= 50 ? '#9333ea' : '#f43f5e';

  const handleExport = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      score,
      status: statusLabel,
      passed: CHECKS.filter((c) => checked.includes(c.id)).map((c) => c.label),
      remediation: missing.map((c) => c.label),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apex-security-seo-audit-${score}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display font-bold text-xl text-[#1e1b2e] dark:text-white">{t.title}</h3>
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#9333ea] hover:bg-[#7e22ce] text-white text-sm font-semibold cursor-pointer"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>{t.exportBtn}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CHECKS.map((item) => {
            const active = checked.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggle(item.id)}
                className={`text-left p-4 rounded-2xl border flex items-start gap-3 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#f5f0ff] dark:bg-[#241b40] border-[#9333ea] text-[#1e1b2e] dark:text-white'
                    : 'bg-white dark:bg-[#131122] border-[#ede5ff] dark:border-[#272244] text-[#645e78] dark:text-[#a8a1c7]'
                }`}
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                    active ? 'bg-[#9333ea] border-[#9333ea] text-white' : 'border-[#c4b5fd] dark:border-[#4b4278]'
                  }`}
                >
                  {active && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium leading-snug">{item.label}</div>
                  <div className="font-mono-label text-[11px] text-[#9333ea] dark:text-[#d8b4fe] mt-1">
                    {item.category} · +{item.weight} pts
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl p-6 bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] space-y-5">
          <div className="flex items-center gap-4">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center font-display font-extrabold text-2xl tabular-nums text-[#1e1b2e] dark:text-white shrink-0 border-[6px]"
              style={{ borderColor: ringColor }}
            >
              {score}
            </div>
            <div>
              <div className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7]">{t.score}</div>
              <div className="font-display font-bold text-lg text-[#1e1b2e] dark:text-white flex items-center gap-1.5 mt-0.5">
                <ShieldCheck className="w-4 h-4" style={{ color: ringColor }} aria-hidden="true" />
                {statusLabel}
              </div>
            </div>
          </div>

          {missing.length > 0 && (
            <div className="border-t border-[#e9d5ff] dark:border-[#2d2750] pt-4">
              <div className="font-mono-label text-[11px] uppercase text-[#645e78] dark:text-[#a8a1c7] mb-2">
                {t.todo}
              </div>
              <ul className="space-y-1.5 text-xs text-[#1e1b2e] dark:text-[#e9e4ff]">
                {missing.map((m) => (
                  <li key={m.id} className="flex items-center justify-between gap-2">
                    <span className="truncate">{m.label}</span>
                    <span className="font-mono-label text-[#9333ea] dark:text-[#d8b4fe] shrink-0">+{m.weight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
