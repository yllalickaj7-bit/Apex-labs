import { type FormEvent, useEffect, useState } from 'react';
import { Calendar, Check, Clock, CreditCard } from 'lucide-react';
import type { LangCode } from '../../types/app';

interface BookingRecord {
  id: string;
  service: string;
  date: string;
  slot: string;
  name: string;
  price: number;
  method: string;
}

const BOOK_SERVICES = [
  { id: 'consult', label: 'Konsultim Arkitekture (45 min)', price: 60 },
  { id: 'audit', label: 'Audit Teknik & Sigurie (90 min)', price: 140 },
  { id: 'workshop', label: 'Workshop AI & ERP (2 orë)', price: 220 },
];

const SLOTS = ['09:30', '11:00', '13:30', '15:00', '16:30'];
const STORAGE_KEY = 'apex_bookings_v1';

const LABELS: Record<LangCode, { title: string; service: string; date: string; time: string; name: string; email: string; payment: string; confirm: string; confirmed: string; saved: string }> = {
  sq: { title: 'Rezervim & Pagesë Online (Demo Live)', service: 'Zgjidhni shërbimin', date: 'Data', time: 'Orari i lirë', name: 'Emri i plotë', email: 'Email', payment: 'Mënyra e pagesës', confirm: 'Konfirmo rezervimin', confirmed: 'Rezervimi u konfirmua!', saved: 'Rezervimet tuaja' },
  en: { title: 'Online Booking & Checkout (Live Demo)', service: 'Select service', date: 'Date', time: 'Available time', name: 'Full name', email: 'Email', payment: 'Payment method', confirm: 'Confirm booking', confirmed: 'Booking confirmed!', saved: 'Your bookings' },
  de: { title: 'Online-Buchung & Checkout (Live-Demo)', service: 'Leistung wählen', date: 'Datum', time: 'Freier Termin', name: 'Name', email: 'E-Mail', payment: 'Zahlungsart', confirm: 'Buchung bestätigen', confirmed: 'Buchung bestätigt!', saved: 'Ihre Buchungen' },
  it: { title: 'Prenotazione & Checkout Online', service: 'Seleziona servizio', date: 'Data', time: 'Orario disponibile', name: 'Nome', email: 'Email', payment: 'Metodo di pagamento', confirm: 'Conferma prenotazione', confirmed: 'Prenotazione confermata!', saved: 'Le tue prenotazioni' },
  fr: { title: 'Réservation & Paiement en Ligne', service: 'Choisir un service', date: 'Date', time: 'Créneau libre', name: 'Nom', email: 'Email', payment: 'Moyen de paiement', confirm: 'Confirmer', confirmed: 'Réservation confirmée !', saved: 'Vos réservations' },
  es: { title: 'Reserva & Pago Online', service: 'Elegir servicio', date: 'Fecha', time: 'Horario disponible', name: 'Nombre', email: 'Email', payment: 'Método de pago', confirm: 'Confirmar reserva', confirmed: '¡Reserva confirmada!', saved: 'Tus reservas' },
};

export function BookingPayTool({ lang }: { lang: LangCode }) {
  const t = LABELS[lang];
  const [svcId, setSvcId] = useState(BOOK_SERVICES[0].id);
  const [date, setDate] = useState('2026-12-28');
  const [slot, setSlot] = useState('11:00');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [method, setMethod] = useState<'Card' | 'Apple Pay' | 'Invoice'>('Card');
  const [error, setError] = useState('');
  const [lastBooking, setLastBooking] = useState<BookingRecord | null>(null);
  const [records, setRecords] = useState<BookingRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records.slice(0, 5)));
    } catch {
      // ignore
    }
  }, [records]);

  const service = BOOK_SERVICES.find((s) => s.id === svcId) ?? BOOK_SERVICES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Ju lutemi plotësoni emrin dhe emailin.');
      return;
    }
    setError('');
    const record: BookingRecord = {
      id: `BK-${Math.floor(10000 + Math.random() * 89999)}`,
      service: service.label,
      date,
      slot,
      name: name.trim(),
      price: service.price,
      method,
    };
    setLastBooking(record);
    setRecords((prev) => [record, ...prev.slice(0, 4)]);
    setName('');
    setEmail('');
  };

  return (
    <div className="space-y-6">
      <h3 className="font-display font-bold text-xl text-[#1e1b2e] dark:text-white">{t.title}</h3>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6" noValidate>
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {BOOK_SERVICES.map((item) => {
              const active = item.id === svcId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSvcId(item.id)}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-[#f5f0ff] dark:bg-[#241e44] border-[#7c3aed] text-[#1e1b2e] dark:text-white'
                      : 'bg-white dark:bg-[#131122] border-[#ede5ff] dark:border-[#272244] text-[#645e78] dark:text-[#a8a1c7]'
                  }`}
                >
                  <div className="font-display font-bold text-xs leading-snug">{item.label}</div>
                  <div className="font-mono-label text-sm font-bold text-[#7c3aed] dark:text-[#c4b5fd] mt-2 tabular-nums">
                    €{item.price}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-1.5">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {t.date}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-[#1e1b2e] dark:text-white"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-1.5">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {t.time}
              </label>
              <div className="flex flex-wrap gap-2">
                {SLOTS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlot(s)}
                    className={`px-3 py-2 rounded-xl font-mono-label text-xs transition-colors cursor-pointer ${
                      slot === s
                        ? 'bg-[#7c3aed] text-white'
                        : 'bg-[#f5f0ff] dark:bg-[#1a1730] text-[#1e1b2e] dark:text-[#d6cff7]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder={t.name}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-[#1e1b2e] dark:text-white"
            />
            <input
              type="email"
              placeholder={t.email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-[#1e1b2e] dark:text-white"
            />
          </div>

          <div>
            <p className="flex items-center gap-1.5 font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-2">
              <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
              {t.payment}
            </p>
            <div className="flex flex-wrap gap-2">
              {(['Card', 'Apple Pay', 'Invoice'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    method === m
                      ? 'bg-[#7c3aed] border-[#7c3aed] text-white'
                      : 'bg-white dark:bg-[#131122] border-[#ede5ff] dark:border-[#272244] text-[#645e78] dark:text-[#a8a1c7]'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="text-xs text-rose-500">{error}</p>}
        </div>

        <div className="rounded-2xl p-6 bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="font-mono-label text-xs uppercase text-[#7c3aed] dark:text-[#c4b5fd]">{t.service}</div>
            <div className="font-display font-bold text-base text-[#1e1b2e] dark:text-white">{service.label}</div>
            <div className="text-xs text-[#645e78] dark:text-[#a8a1c7] font-mono-label">
              {date} · {slot} · {method}
            </div>
            <div className="font-display font-extrabold text-3xl text-[#1e1b2e] dark:text-white pt-2 tabular-nums">
              €{service.price}.00
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            {t.confirm}
          </button>

          {lastBooking && (
            <div className="p-3 rounded-xl bg-white dark:bg-[#0e0c1a] border border-emerald-300 dark:border-emerald-700 text-xs flex items-start gap-2">
              <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="font-semibold text-[#1e1b2e] dark:text-white">{t.confirmed}</div>
                <div className="font-mono-label text-[#645e78] dark:text-[#a8a1c7]">{lastBooking.id}</div>
              </div>
            </div>
          )}
        </div>
      </form>

      {records.length > 0 && (
        <div>
          <p className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-2">{t.saved}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {records.map((r) => (
              <div key={r.id} className="p-4 rounded-xl bg-white dark:bg-[#131122] border border-[#ede5ff] dark:border-[#272244] text-xs">
                <div className="flex justify-between font-mono-label text-[#7c3aed] dark:text-[#c4b5fd] mb-1">
                  <span>{r.id}</span>
                  <span className="tabular-nums">€{r.price}</span>
                </div>
                <div className="font-semibold text-[#1e1b2e] dark:text-white">{r.name}</div>
                <div className="text-[#645e78] dark:text-[#a8a1c7] mt-0.5">{r.date} · {r.slot} · {r.method}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
