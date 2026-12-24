/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ChevronDown, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import {
  LANGUAGES,
  SERVICE_META,
  type LangCode,
  type PageId,
  type ServiceRouteId,
  type ThemeMode,
} from './types/app';
import { TRANSLATIONS } from './i18n/translations';
import { HomePage } from './components/pages/HomePage';
import { ServiceDetailPage } from './components/pages/ServiceDetailPage';
import { PricingPage } from './components/pages/PricingPage';
import { ContactPage } from './components/pages/ContactPage';

const LANG_KEY = 'apex_lang_v1';
const THEME_KEY = 'apex_theme_v1';
const BUNDLE_KEY = 'apex_bundle_v1';

const VALID_PAGES = new Set<string>([
  'home',
  'pricing',
  'contact',
  ...SERVICE_META.map((s) => s.id),
]);

function parseHashToPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#/, '').trim();
  return VALID_PAGES.has(raw) ? (raw as PageId) : 'home';
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialLang(): LangCode {
  if (typeof window === 'undefined') return 'sq';
  try {
    const saved = localStorage.getItem(LANG_KEY) as LangCode | null;
    if (saved && saved in TRANSLATIONS) return saved;
  } catch {
    // ignore
  }
  return 'sq';
}

export default function App() {
  const [page, setPage] = useState<PageId>(() => parseHashToPage());
  const [lang, setLang] = useState<LangCode>(() => getInitialLang());
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [bundle, setBundle] = useState<ServiceRouteId[]>(() => {
    try {
      const raw = localStorage.getItem(BUNDLE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ServiceRouteId[];
        return parsed.filter((id) => SERVICE_META.some((s) => s.id === id));
      }
    } catch {
      // ignore
    }
    return ['webora', 'apex-fiskalizimi'];
  });

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(BUNDLE_KEY, JSON.stringify(bundle));
    } catch {
      // ignore
    }
  }, [bundle]);

  useEffect(() => {
    const sync = () => setPage(parseHashToPage());
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const navigate = useCallback((next: PageId) => {
    setPage(next);
    setMobileOpen(false);
    setLangMenuOpen(false);
    const nextHash = next === 'home' ? '' : `#${next}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(
        null,
        '',
        nextHash || `${window.location.pathname}${window.location.search}`
      );
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleBundleService = useCallback((id: ServiceRouteId) => {
    setBundle((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleAddAndGoPricing = useCallback(
    (id: ServiceRouteId) => {
      setBundle((prev) => (prev.includes(id) ? prev : [...prev, id]));
      navigate('pricing');
    },
    [navigate]
  );

  const isServicePage = SERVICE_META.some((s) => s.id === page);
  const currentLangMeta = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0b0a14] text-[#1e1b2e] dark:text-[#f4f2ff] transition-colors">
      {/* Unified Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#0b0a14]/90 backdrop-blur-md border-b border-[#f0e9ff] dark:border-[#1e1a36]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-display font-extrabold text-xl tracking-tight wordmark-gradient whitespace-nowrap shrink-0 cursor-pointer"
          >
            APEX LABS
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => navigate('home')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                page === 'home'
                  ? 'text-[#7c3aed] dark:text-[#c4b5fd] font-semibold'
                  : 'text-[#645e78] dark:text-[#b4aed1] hover:text-[#1e1b2e] dark:hover:text-white'
              }`}
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => navigate('webora')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isServicePage
                  ? 'text-[#7c3aed] dark:text-[#c4b5fd] font-semibold'
                  : 'text-[#645e78] dark:text-[#b4aed1] hover:text-[#1e1b2e] dark:hover:text-white'
              }`}
            >
              {t.nav.services}
            </button>
            <button
              type="button"
              onClick={() => navigate('pricing')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                page === 'pricing'
                  ? 'text-[#7c3aed] dark:text-[#c4b5fd] font-semibold'
                  : 'text-[#645e78] dark:text-[#b4aed1] hover:text-[#1e1b2e] dark:hover:text-white'
              }`}
            >
              {t.nav.pricing}
              {bundle.length > 0 && (
                <span className="ml-1.5 font-mono-label text-xs text-[#7c3aed] dark:text-[#c4b5fd]">
                  ({bundle.length})
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                page === 'contact'
                  ? 'text-[#7c3aed] dark:text-[#c4b5fd] font-semibold'
                  : 'text-[#645e78] dark:text-[#b4aed1] hover:text-[#1e1b2e] dark:hover:text-white'
              }`}
            >
              {t.nav.contact}
            </button>
          </nav>

          {/* Controls: Language + Theme + Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-expanded={langMenuOpen}
                aria-label={t.nav.language}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-xs font-mono-label font-semibold text-[#1e1b2e] dark:text-[#e9e4ff] hover:border-[#7c3aed] transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#7c3aed] dark:text-[#c4b5fd]" aria-hidden="true" />
                <span>{currentLangMeta.short}</span>
                <ChevronDown className="w-3 h-3 opacity-70" aria-hidden="true" />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 rounded-2xl bg-white dark:bg-[#151228] border border-[#e9d5ff] dark:border-[#2d2750] shadow-xl py-1.5 z-50">
                  {LANGUAGES.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        setLang(opt.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-sm flex items-center justify-between transition-colors cursor-pointer ${
                        opt.code === lang
                          ? 'bg-[#f5f0ff] dark:bg-[#231d42] text-[#7c3aed] dark:text-[#c4b5fd] font-semibold'
                          : 'text-[#1e1b2e] dark:text-[#e9e4ff] hover:bg-[#f8f5ff] dark:hover:bg-[#1d1836]'
                      }`}
                    >
                      <span>{opt.native}</span>
                      <span className="font-mono-label text-[10px] opacity-70">{opt.short}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? t.nav.lightMode : t.nav.darkMode}
              title={theme === 'dark' ? t.nav.lightMode : t.nav.darkMode}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-[#7c3aed] dark:text-[#f0abfc] hover:border-[#7c3aed] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? t.nav.close : t.nav.menu}
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-[#1e1b2e] dark:text-white cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#ede5ff] dark:border-[#1e1a36] bg-white dark:bg-[#0e0c1a] px-4 py-4 space-y-4 max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="py-2.5 px-3 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] text-xs font-semibold text-[#1e1b2e] dark:text-white"
              >
                {t.nav.home}
              </button>
              <button
                type="button"
                onClick={() => navigate('pricing')}
                className="py-2.5 px-3 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] text-xs font-semibold text-[#1e1b2e] dark:text-white"
              >
                {t.nav.pricing}
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="py-2.5 px-3 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] text-xs font-semibold text-[#1e1b2e] dark:text-white"
              >
                {t.nav.contact}
              </button>
            </div>

            <div>
              <p className="font-mono-label text-[11px] uppercase text-[#645e78] dark:text-[#a8a1c7] mb-2">
                {t.common.exploreProducts} (9)
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {SERVICE_META.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => navigate(s.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm flex items-center justify-between ${
                      page === s.id
                        ? 'bg-[#7c3aed] text-white font-semibold'
                        : 'bg-[#f8f5ff] dark:bg-[#161328] text-[#1e1b2e] dark:text-[#e9e4ff]'
                    }`}
                  >
                    <span>{t.services[s.id].name}</span>
                    <span className="font-mono-label text-xs opacity-75">€{s.monthlyBase}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Active View */}
      {page === 'home' && <HomePage t={t} onNavigate={navigate} />}
      {page === 'pricing' && (
        <PricingPage
          t={t}
          bundle={bundle}
          onToggleService={toggleBundleService}
          onNavigate={navigate}
        />
      )}
      {page === 'contact' && <ContactPage t={t} preselectedServices={bundle} />}
      {isServicePage && (
        <ServiceDetailPage
          key={`${page}-${lang}`}
          serviceId={page as ServiceRouteId}
          lang={lang}
          t={t}
          onNavigate={navigate}
          onAddServiceToBundle={handleAddAndGoPricing}
        />
      )}

      {/* Full Ecosystem Footer */}
      <footer className="bg-[#f5f0ff] dark:bg-[#0f0d1c] border-t border-[#e9d5ff] dark:border-[#1e1a36]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="sm:col-span-2 lg:col-span-1 space-y-3">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="font-display font-extrabold text-lg wordmark-gradient cursor-pointer"
              >
                APEX LABS
              </button>
              <p className="text-sm text-[#645e78] dark:text-[#a8a1c7] leading-relaxed">
                {t.common.footerTagline}
              </p>
              <div className="font-mono-label text-xs text-[#7c3aed] dark:text-[#c4b5fd]">
                {t.common.readyForVercel} · 6 Languages
              </div>
            </div>

            <div className="lg:col-span-2">
              <p className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-3">
                {t.common.exploreProducts}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-sm">
                {SERVICE_META.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => navigate(s.id)}
                    className="text-left text-[#1e1b2e] dark:text-[#d6cff7] hover:text-[#7c3aed] dark:hover:text-[#c4b5fd] transition-colors cursor-pointer"
                  >
                    {t.services[s.id].name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-3">
                {t.common.companyLinks}
              </p>
              <div className="flex flex-col items-start gap-2 text-sm">
                <button
                  type="button"
                  onClick={() => navigate('home')}
                  className="text-[#1e1b2e] dark:text-[#d6cff7] hover:text-[#7c3aed] dark:hover:text-[#c4b5fd] cursor-pointer"
                >
                  {t.nav.home}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('pricing')}
                  className="text-[#1e1b2e] dark:text-[#d6cff7] hover:text-[#7c3aed] dark:hover:text-[#c4b5fd] cursor-pointer"
                >
                  {t.nav.pricing}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="text-[#1e1b2e] dark:text-[#d6cff7] hover:text-[#7c3aed] dark:hover:text-[#c4b5fd] cursor-pointer"
                >
                  {t.nav.contact}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#e9d5ff] dark:border-[#1e1a36] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#645e78] dark:text-[#a8a1c7]">
            <span>© 2026 Apex Labs. {t.common.footerRights}</span>
            <span>Prishtinë · Tiranë · Zürich</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
