import { SERVICE_META, type LangCode, type PageId, type ServiceRouteId } from '../../types/app';
import type { TranslationPack } from '../../i18n/translations';
import { WeboraConfigurator } from '../tools/WeboraConfigurator';
import { ShegaApiPlayground } from '../tools/ShegaApiPlayground';
import { FiscalInvoiceTool } from '../tools/FiscalInvoiceTool';
import { MediaRoiSimulator } from '../tools/MediaRoiSimulator';
import { CloudAiBuilder } from '../tools/CloudAiBuilder';
import { MobileAppBuilder } from '../tools/MobileAppBuilder';
import { BookingPayTool } from '../tools/BookingPayTool';
import { CrmPipelineTool } from '../tools/CrmPipelineTool';
import { CyberSeoAuditTool } from '../tools/CyberSeoAuditTool';

interface ServiceDetailPageProps {
  serviceId: ServiceRouteId;
  lang: LangCode;
  t: TranslationPack;
  onNavigate: (page: PageId) => void;
  onAddServiceToBundle: (serviceId: ServiceRouteId) => void;
}

export function ServiceDetailPage({
  serviceId,
  lang,
  t,
  onNavigate,
  onAddServiceToBundle,
}: ServiceDetailPageProps) {
  const meta = SERVICE_META.find((s) => s.id === serviceId) ?? SERVICE_META[0];
  const copy = t.services[serviceId];

  const renderTool = () => {
    switch (serviceId) {
      case 'webora':
        return <WeboraConfigurator lang={lang} onAddToBundle={() => onAddServiceToBundle('webora')} />;
      case 'shega-dev':
        return <ShegaApiPlayground lang={lang} />;
      case 'apex-fiskalizimi':
        return <FiscalInvoiceTool lang={lang} />;
      case 'apex-media':
        return <MediaRoiSimulator lang={lang} />;
      case 'apex-cloud-ai':
        return <CloudAiBuilder lang={lang} />;
      case 'apex-mobile':
        return <MobileAppBuilder lang={lang} />;
      case 'apex-booking':
        return <BookingPayTool lang={lang} />;
      case 'apex-crm':
        return <CrmPipelineTool lang={lang} />;
      case 'apex-cyber':
        return <CyberSeoAuditTool lang={lang} />;
    }
  };

  return (
    <main className="flex-1 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back + Horizontal Scrollable Service Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f5f0ff] dark:bg-[#1a1730] text-[#7c3aed] dark:text-[#d8b4fe] text-sm font-semibold border border-[#e9d5ff] dark:border-[#2d2750] hover:bg-[#ede9fe] dark:hover:bg-[#241e44] transition-colors cursor-pointer whitespace-nowrap"
          >
            ← {t.nav.backHome}
          </button>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {SERVICE_META.map((item) => {
              const active = item.id === serviceId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#7c3aed] text-white'
                      : 'bg-[#f5f0ff] dark:bg-[#1a1730] text-[#645e78] dark:text-[#a8a1c7] hover:text-[#7c3aed] dark:hover:text-white'
                  }`}
                >
                  {t.services[item.id].name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gradient Header Block */}
        <section
          className="detail-gradient-header p-7 sm:p-11 text-white"
          style={{ background: meta.gradient }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span className="font-mono-label text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm">
              {copy.tag}
            </span>
            <span className="font-mono-label text-xs tabular-nums bg-black/20 px-3 py-1 rounded-full">
              {copy.highlightMetric} · €{meta.monthlyBase}{t.pricing.perMonth}
            </span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4 [text-wrap:balance]">
            {copy.title}
          </h1>
          <p className="text-base sm:text-lg text-white/90 max-w-3xl leading-relaxed mb-6">
            {copy.lead}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onAddServiceToBundle(serviceId)}
              className="px-5 py-2.5 rounded-full bg-white text-[#7c3aed] text-sm font-semibold hover:bg-[#f5f0ff] transition-colors cursor-pointer"
            >
              + {t.pricing.requestQuote}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 rounded-full bg-white/15 border border-white/30 text-white text-sm font-semibold hover:bg-white/25 transition-colors cursor-pointer"
            >
              {t.nav.contact}
            </button>
            {serviceId === 'apex-fiskalizimi' && (
              <a
                href="https://apexfiskalizimi.vercel.app"
                className="px-5 py-2.5 rounded-full bg-[#1e1b2e] text-white text-sm font-semibold hover:bg-[#2a2545] transition-colors"
              >
                Provoje
              </a>
            )}
          </div>
        </section>

        {/* Live Interactive Product Workspace */}
        <section className="rounded-[24px] border border-[#e9d5ff] dark:border-[#2d2750] bg-white dark:bg-[#131122] p-5 sm:p-8 shadow-sm">
          {renderTool()}
        </section>

        {/* Included Features */}
        <section>
          <h2 className="font-display font-bold text-xl text-[#1e1b2e] dark:text-white mb-5">
            {t.homeSections.includedTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {copy.features.map((feature, idx) => (
              <div key={feature.title} className="lilac-tile p-6">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: idx % 2 === 0 ? meta.accent : '#d946ef' }}
                    aria-hidden="true"
                  />
                  <h3 className="font-display font-bold text-base text-[#1e1b2e] dark:text-white">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-sm text-[#645e78] dark:text-[#b4aed1] leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
