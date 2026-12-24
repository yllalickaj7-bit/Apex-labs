import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CLOUD_IMAGE,
  HERO_IMAGE,
  MOBILE_IMAGE,
  SERVICE_META,
  type PageId,
  type ServiceRouteId,
} from '../../types/app';
import type { TranslationPack } from '../../i18n/translations';
import { ServiceGlyph } from '../ServiceGlyph';

interface HomePageProps {
  t: TranslationPack;
  onNavigate: (page: PageId) => void;
}

type CategoryFilter = 'all' | 'build' | 'commerce' | 'growth' | 'ops';

export function HomePage({ t, onNavigate }: HomePageProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const filteredServices =
    filter === 'all' ? SERVICE_META : SERVICE_META.filter((s) => s.category === filter);

  const filters: Array<{ id: CategoryFilter; label: string }> = [
    { id: 'all', label: t.homeSections.filterAll },
    { id: 'build', label: t.homeSections.filterBuild },
    { id: 'commerce', label: t.homeSections.filterCommerce },
    { id: 'growth', label: t.homeSections.filterGrowth },
    { id: 'ops', label: t.homeSections.filterOps },
  ];

  const scrollToCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="flex-1">
      {/* Dramatic 2-Column Hero */}
      <section className="relative overflow-hidden subtle-grid-bg pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20 border-b border-[#f0e9ff] dark:border-[#1e1a36]">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full opacity-25 dark:opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #d946ef 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-xs font-mono-label uppercase tracking-wider text-[#7c3aed] dark:text-[#c4b5fd] mb-4">
                {t.hero.kicker}
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.6rem] tracking-tight leading-[1.06] text-[#1e1b2e] dark:text-white mb-5 [text-wrap:balance]">
                {t.hero.titleLine1}
                <br />
                <span className="hero-gradient-text">{t.hero.titleGradient}</span>
              </h1>

              <p className="text-base sm:text-lg text-[#645e78] dark:text-[#b4aed1] max-w-xl leading-relaxed mb-7">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToCatalog}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#7c3aed] via-[#9333ea] to-[#d946ef] text-white font-semibold text-sm shadow-lg shadow-[#7c3aed]/25 hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f5f0ff] dark:bg-[#1a1730] text-[#7c3aed] dark:text-[#d8b4fe] border border-[#e9d5ff] dark:border-[#322b57] font-semibold text-sm hover:bg-[#ede9fe] dark:hover:bg-[#241e44] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.hero.secondaryCta}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[260px] lg:min-h-[360px] rounded-[26px] overflow-hidden border border-[#e9d5ff] dark:border-[#2d2750] shadow-xl bg-[#120f24]">
                <img
                  src={HERO_IMAGE}
                  alt="Apex Labs Ecosystem Architecture"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a14]/90 via-[#0b0a14]/25 to-transparent flex flex-col justify-end p-6 text-white">
                  <div className="font-mono-label text-[11px] uppercase tracking-wider text-[#d8b4fe]">
                    {t.hero.visualLabel}
                  </div>
                  <div className="font-display font-bold text-lg mt-1 leading-snug">
                    {t.hero.visualCaption}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10 pt-8 border-t border-[#ede5ff] dark:border-[#221d3b]">
            {t.hero.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#1e1b2e] dark:text-white tabular-nums">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-[#645e78] dark:text-[#a8a1c7] mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Catalog of 9 Real Sellable Interactive Services */}
      <section id="catalog" className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1e1b2e] dark:text-white tracking-tight [text-wrap:balance]">
                {t.homeSections.catalogTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#645e78] dark:text-[#b4aed1] mt-2.5 leading-relaxed">
                {t.homeSections.catalogSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] self-start">
              {filters.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-[#7c3aed] text-[#7c3aed] dark:text-white shadow-sm'
                        : 'text-[#645e78] dark:text-[#a8a1c7] hover:text-[#1e1b2e] dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((meta) => {
              const copy = t.services[meta.id as ServiceRouteId];
              return (
                <div key={meta.id} className={meta.id === 'apex-fiskalizimi' ? 'flex flex-col gap-3' : 'contents'}>
                <button
                  type="button"
                  onClick={() => onNavigate(meta.id)}
                  className="text-left card-apex overflow-hidden flex flex-col justify-between group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed]"
                >
                  <div className="w-full">
                    <div className="h-1.5 w-full" style={{ backgroundColor: meta.accent }} />
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center justify-between mb-5 gap-2">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${meta.accent}18`, color: meta.accent }}
                        >
                          <ServiceGlyph id={meta.id} className="w-6 h-6" />
                        </div>
                        <div className="text-xs font-mono-label text-[#645e78] dark:text-[#a8a1c7]">
                          {copy.badge} · <span className="tabular-nums">€{meta.monthlyBase}{t.pricing.perMonth}</span>
                        </div>
                      </div>

                      <h3 className="font-display font-bold text-xl text-[#1e1b2e] dark:text-white mb-2">
                        {copy.name}
                      </h3>
                      <p className="text-sm text-[#645e78] dark:text-[#b4aed1] leading-relaxed">
                        {copy.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="w-full px-6 sm:px-7 pb-6 pt-3 flex items-center justify-between border-t border-[#f5f0ff] dark:border-[#1f1b38]">
                    <span className="font-mono-label text-xs text-[#645e78] dark:text-[#a8a1c7] tabular-nums">
                      {copy.highlightMetric}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 text-sm font-semibold group-hover:translate-x-0.5 transition-transform"
                      style={{ color: meta.accent }}
                    >
                      {t.nav.openTool} →
                    </span>
                  </div>
                </button>
                {meta.id === 'apex-fiskalizimi' && (
                  <a
                    href="https://apexfiskalizimi.vercel.app"
                    className="text-center rounded-xl py-3 font-semibold text-white"
                    style={{ backgroundColor: meta.accent }}
                  >
                    Provoje
                  </a>
                )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visual Ecosystem Split */}
      <section className="py-12 lg:py-16 bg-[#f8f5ff] dark:bg-[#0f0d1c] border-y border-[#ede5ff] dark:border-[#1e1a36]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1e1b2e] dark:text-white tracking-tight">
              {t.homeSections.ecosystemTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#645e78] dark:text-[#b4aed1] mt-2 leading-relaxed">
              {t.homeSections.ecosystemSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              type="button"
              onClick={() => onNavigate('apex-cloud-ai')}
              className="group relative rounded-[24px] overflow-hidden border border-[#e9d5ff] dark:border-[#2d2750] h-64 sm:h-72 text-left cursor-pointer bg-[#120f24]"
            >
              <img
                src={CLOUD_IMAGE}
                alt="Apex Cloud & AI"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a14]/90 via-[#0b0a14]/35 to-transparent p-6 sm:p-8 flex flex-col justify-end text-white">
                <span className="font-mono-label text-xs text-[#c4b5fd] uppercase">
                  {t.services['apex-cloud-ai'].badge}
                </span>
                <h3 className="font-display font-bold text-2xl mt-1">
                  {t.services['apex-cloud-ai'].name}
                </h3>
                <p className="text-sm text-white/85 mt-1 max-w-md">
                  {t.services['apex-cloud-ai'].shortDesc}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('apex-mobile')}
              className="group relative rounded-[24px] overflow-hidden border border-[#e9d5ff] dark:border-[#2d2750] h-64 sm:h-72 text-left cursor-pointer bg-[#120f24]"
            >
              <img
                src={MOBILE_IMAGE}
                alt="Apex Mobile"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a14]/90 via-[#0b0a14]/35 to-transparent p-6 sm:p-8 flex flex-col justify-end text-white">
                <span className="font-mono-label text-xs text-[#f0abfc] uppercase">
                  {t.services['apex-mobile'].badge}
                </span>
                <h3 className="font-display font-bold text-2xl mt-1">
                  {t.services['apex-mobile'].name}
                </h3>
                <p className="text-sm text-white/85 mt-1 max-w-md">
                  {t.services['apex-mobile'].shortDesc}
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Proof / Client Outcomes */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1e1b2e] dark:text-white mb-8 tracking-tight">
            {t.homeSections.proofTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.homeSections.proofItems.map((item) => (
              <div key={item.client} className="lilac-tile p-6 sm:p-7">
                <div className="font-display font-extrabold text-2xl text-[#7c3aed] dark:text-[#c4b5fd] tabular-nums mb-1">
                  {item.metric}
                </div>
                <div className="font-mono-label text-xs text-[#645e78] dark:text-[#a8a1c7] mb-3">
                  {item.client}
                </div>
                <p className="text-sm text-[#1e1b2e] dark:text-[#e9e4ff] leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div
            className="mt-12 rounded-[26px] p-8 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl"
            style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #9333ea 50%, #d946ef 100%)' }}
          >
            <div className="max-w-xl">
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">
                {t.homeSections.ctaTitle}
              </h3>
              <p className="text-sm sm:text-base text-white/90 mt-2">
                {t.homeSections.ctaSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('pricing')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#7c3aed] font-semibold text-sm hover:bg-[#f5f0ff] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.homeSections.ctaButton}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
