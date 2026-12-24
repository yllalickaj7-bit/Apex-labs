import { useState } from 'react';
import { Check, Download } from 'lucide-react';
import { SERVICE_META, type PageId, type ServiceRouteId } from '../../types/app';
import type { TranslationPack } from '../../i18n/translations';
import { ServiceGlyph } from '../ServiceGlyph';

interface PricingPageProps {
  t: TranslationPack;
  bundle: ServiceRouteId[];
  onToggleService: (id: ServiceRouteId) => void;
  onNavigate: (page: PageId) => void;
}

export function PricingPage({ t, bundle, onToggleService, onNavigate }: PricingPageProps) {
  const [annual, setAnnual] = useState(true);
  const [exported, setExported] = useState(false);

  const selectedMeta = SERVICE_META.filter((s) => bundle.includes(s.id));
  const rawMonthly = selectedMeta.reduce((sum, s) => sum + s.monthlyBase, 0);
  const rawSetup = selectedMeta.reduce((sum, s) => sum + s.oneTimeBase, 0);
  const discountRate =
    selectedMeta.length >= 4 ? 0.18 : selectedMeta.length >= 2 ? 0.1 : 0;
  const billingMult = annual ? 0.85 : 1;
  const finalMonthly = Math.round(rawMonthly * (1 - discountRate) * billingMult);
  const finalAnnual = finalMonthly * 12;

  const handleExport = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      billing: annual ? 'annual' : 'monthly',
      bundleDiscountPercent: Math.round(discountRate * 100),
      services: selectedMeta.map((s) => ({
        id: s.id,
        name: t.services[s.id].name,
        monthlyBase: s.monthlyBase,
        setupOneTime: s.oneTimeBase,
      })),
      monthlyTotal: finalMonthly,
      annualTotal: finalAnnual,
      setupTotal: rawSetup,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'apex-labs-quote.json';
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    window.setTimeout(() => setExported(false), 2000);
  };

  return (
    <main className="flex-1 py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono-label text-xs uppercase text-[#7c3aed] dark:text-[#c4b5fd] mb-2">
              {t.pricing.kicker}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#1e1b2e] dark:text-white tracking-tight">
              {t.pricing.title}
            </h1>
            <p className="text-base text-[#645e78] dark:text-[#b4aed1] mt-3">
              {t.pricing.subtitle}
            </p>
          </div>

          <div className="inline-flex items-center p-1 rounded-2xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] self-start">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-colors ${
                !annual ? 'bg-white dark:bg-[#7c3aed] text-[#7c3aed] dark:text-white shadow-sm' : 'text-[#645e78] dark:text-[#a8a1c7]'
              }`}
            >
              {t.pricing.monthly}
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-colors ${
                annual ? 'bg-white dark:bg-[#7c3aed] text-[#7c3aed] dark:text-white shadow-sm' : 'text-[#645e78] dark:text-[#a8a1c7]'
              }`}
            >
              {t.pricing.annual} <span className="ml-1 text-xs font-mono-label">{t.pricing.saveBadge}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs text-[#645e78] dark:text-[#a8a1c7]">{t.pricing.selectHint}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICE_META.map((meta) => {
                const active = bundle.includes(meta.id);
                const copy = t.services[meta.id];
                return (
                  <button
                    key={meta.id}
                    type="button"
                    onClick={() => onToggleService(meta.id)}
                    className={`text-left p-5 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      active
                        ? 'bg-[#f5f0ff] dark:bg-[#221c40] border-[#7c3aed] shadow-sm'
                        : 'bg-white dark:bg-[#131122] border-[#ede5ff] dark:border-[#272244] hover:border-[#c4b5fd]'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${meta.accent}18`, color: meta.accent }}
                      >
                        <ServiceGlyph id={meta.id} className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-base text-[#1e1b2e] dark:text-white">
                          {copy.name}
                        </div>
                        <div className="font-mono-label text-xs text-[#645e78] dark:text-[#a8a1c7] mt-0.5 tabular-nums">
                          €{meta.monthlyBase}{t.pricing.perMonth} · €{meta.oneTimeBase} setup
                        </div>
                      </div>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                        active
                          ? 'bg-[#7c3aed] border-[#7c3aed] text-white'
                          : 'border-[#c4b5fd] dark:border-[#4b4278]'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="lg:col-span-4 rounded-[24px] p-6 sm:p-7 bg-[#120f24] text-white border border-[#2d2750] lg:sticky lg:top-24 space-y-5">
            <h2 className="font-display font-bold text-xl">{t.pricing.summaryTitle}</h2>

            {selectedMeta.length === 0 ? (
              <p className="text-sm text-white/70">{t.pricing.emptySelection}</p>
            ) : (
              <>
                <ul className="space-y-2 text-sm">
                  {selectedMeta.map((s) => (
                    <li key={s.id} className="flex justify-between gap-2 text-white/90">
                      <span>{t.services[s.id].name}</span>
                      <span className="font-mono-label tabular-nums">€{s.monthlyBase}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-white/15 pt-4 space-y-2 text-sm">
                  {discountRate > 0 && (
                    <div className="flex justify-between text-[#f0abfc]">
                      <span>{t.pricing.bundleDiscount}</span>
                      <span className="font-mono-label">-{Math.round(discountRate * 100)}%</span>
                    </div>
                  )}
                  <div className="flex justify-between text-white/75">
                    <span>{t.pricing.setupLabel}</span>
                    <span className="font-mono-label tabular-nums">€{rawSetup.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-display font-extrabold text-2xl pt-2">
                    <span>{t.pricing.monthlyTotal}</span>
                    <span className="tabular-nums">€{finalMonthly.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-white/70 font-mono-label">
                    <span>{t.pricing.annualTotal}</span>
                    <span className="tabular-nums">€{finalAnnual.toLocaleString()}</span>
                  </div>
                </div>
              </>
            )}

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#d946ef] text-white font-semibold text-sm hover:opacity-95 transition-opacity cursor-pointer"
              >
                {t.pricing.requestQuote}
              </button>
              <button
                type="button"
                onClick={handleExport}
                disabled={selectedMeta.length === 0}
                className="w-full py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-medium text-xs inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-40 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{exported ? t.pricing.exported : t.pricing.exportJson}</span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
