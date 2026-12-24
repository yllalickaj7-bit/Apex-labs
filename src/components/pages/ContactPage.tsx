import { type FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Mail, MapPin } from 'lucide-react';
import { SERVICE_META, type ServiceRouteId } from '../../types/app';
import type { TranslationPack } from '../../i18n/translations';

interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  company: string;
  budget: string;
  services: string[];
  createdAt: string;
}

const STORAGE_KEY = 'apex_inquiries_v1';

interface ContactPageProps {
  t: TranslationPack;
  preselectedServices: ServiceRouteId[];
}

export function ContactPage({ t, preselectedServices }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState('€3,000 – €10,000');
  const [message, setMessage] = useState('');
  const [selected, setSelected] = useState<ServiceRouteId[]>(
    preselectedServices.length ? preselectedServices : ['webora']
  );
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [history, setHistory] = useState<InquiryRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, 5)));
    } catch {
      // ignore
    }
  }, [history]);

  const toggleService = (id: ServiceRouteId) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.contact.validationError);
      return;
    }
    setError('');
    const record: InquiryRecord = {
      id: `INQ-${Math.floor(1000 + Math.random() * 8999)}`,
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || '—',
      budget,
      services: selected.map((id) => t.services[id].name),
      createdAt: new Date().toLocaleDateString(),
    };
    setHistory((prev) => [record, ...prev.slice(0, 4)]);
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(t.contact.emailDirect);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <main className="flex-1 py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="font-mono-label text-xs uppercase text-[#7c3aed] dark:text-[#c4b5fd] mb-2">
            {t.contact.kicker}
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#1e1b2e] dark:text-white tracking-tight">
            {t.contact.title}
          </h1>
          <p className="text-base text-[#645e78] dark:text-[#b4aed1] mt-3">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-[24px] p-6 sm:p-8 bg-white dark:bg-[#131122] border border-[#e9d5ff] dark:border-[#2d2750] shadow-sm">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7" aria-hidden="true" />
                </div>
                <h2 className="font-display font-bold text-2xl text-[#1e1b2e] dark:text-white">
                  {t.contact.successTitle}
                </h2>
                <p className="text-sm text-[#645e78] dark:text-[#b4aed1] max-w-md mx-auto">
                  {t.contact.successBody}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setCompany('');
                    setMessage('');
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#7c3aed] text-white text-sm font-semibold cursor-pointer"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#645e78] dark:text-[#a8a1c7] mb-1.5">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-[#1e1b2e] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#645e78] dark:text-[#a8a1c7] mb-1.5">
                      {t.contact.emailLabel}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-[#1e1b2e] dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#645e78] dark:text-[#a8a1c7] mb-1.5">
                      {t.contact.companyLabel}
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-[#1e1b2e] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#645e78] dark:text-[#a8a1c7] mb-1.5">
                      {t.contact.budgetLabel}
                    </label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-[#1e1b2e] dark:text-white"
                    >
                      <option>€1,000 – €3,000</option>
                      <option>€3,000 – €10,000</option>
                      <option>€10,000 – €25,000</option>
                      <option>€25,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#645e78] dark:text-[#a8a1c7] mb-2">
                    {t.contact.servicesLabel}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_META.map((s) => {
                      const active = selected.includes(s.id);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => toggleService(s.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#7c3aed] text-white'
                              : 'bg-[#f5f0ff] dark:bg-[#1a1730] text-[#645e78] dark:text-[#a8a1c7]'
                          }`}
                        >
                          {t.services[s.id].name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#645e78] dark:text-[#a8a1c7] mb-1.5">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-[#1e1b2e] dark:text-white"
                  />
                </div>

                {error && <p className="text-xs text-rose-500">{error}</p>}

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#d946ef] text-white font-semibold text-sm hover:opacity-95 transition-opacity cursor-pointer"
                >
                  {t.contact.submit}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="lilac-tile p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-[#1e1b2e] dark:text-white">
                {t.contact.officeTitle}
              </h2>
              <div className="flex items-start gap-3 text-sm text-[#645e78] dark:text-[#b4aed1]">
                <MapPin className="w-4 h-4 text-[#7c3aed] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.contact.officeCities}</span>
              </div>
              <div className="flex items-center justify-between gap-2 text-sm">
                <div className="flex items-center gap-3 text-[#1e1b2e] dark:text-white font-medium">
                  <Mail className="w-4 h-4 text-[#7c3aed] shrink-0" aria-hidden="true" />
                  <span>{t.contact.emailDirect}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 text-xs font-mono-label text-[#7c3aed] dark:text-[#c4b5fd] cursor-pointer"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                  {copiedEmail ? t.common.copied : t.common.copy}
                </button>
              </div>
              <p className="text-xs font-mono-label text-[#645e78] dark:text-[#a8a1c7]">
                {t.contact.responseTime}
              </p>
            </div>

            {history.length > 0 && (
              <div className="rounded-2xl p-5 bg-white dark:bg-[#131122] border border-[#ede5ff] dark:border-[#272244] space-y-3">
                <h3 className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7]">
                  {t.contact.recentTitle}
                </h3>
                {history.map((rec) => (
                  <div key={rec.id} className="p-3 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] text-xs space-y-1">
                    <div className="flex justify-between font-mono-label text-[#7c3aed] dark:text-[#c4b5fd]">
                      <span>{rec.id}</span>
                      <span>{rec.createdAt}</span>
                    </div>
                    <div className="font-semibold text-[#1e1b2e] dark:text-white">{rec.name} · {rec.company}</div>
                    <div className="text-[#645e78] dark:text-[#a8a1c7]">{rec.services.join(', ')}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
