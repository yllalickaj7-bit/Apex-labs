import { useEffect, useMemo, useState } from 'react';
import { Download, Plus, Trash2 } from 'lucide-react';
import type { LangCode } from '../../types/app';

interface InvoiceLine {
  id: string;
  desc: string;
  qty: number;
  unitPrice: number;
}

interface SavedInvoice {
  nivf: string;
  client: string;
  nipt: string;
  total: number;
  vat: number;
  date: string;
}

const STORAGE_KEY = 'apex_fiscal_invoices_v1';

const LABELS: Record<LangCode, { title: string; client: string; nipt: string; vat: string; addLine: string; item: string; qty: string; price: string; subtotal: string; total: string; issue: string; download: string; history: string; preview: string; nivf: string }> = {
  sq: { title: 'Fiskalizues Live i Faturës', client: 'Emri i klientit', nipt: 'NIPT / Nr. Fiskal', vat: 'Shkalla e TVSH', addLine: 'Shto artikull', item: 'Përshkrimi', qty: 'Sasia', price: 'Çmimi (€)', subtotal: 'Pa TVSH', total: 'Totali me TVSH', issue: 'Fiskalizo & Ruaj', download: 'Eksporto faturën', history: 'Faturat e fiskalizuara', preview: 'Faturë e fiskalizuar', nivf: 'Kodi NIVF' },
  en: { title: 'Live Invoice Fiscalizer', client: 'Client name', nipt: 'Tax ID / NIPT', vat: 'VAT rate', addLine: 'Add line item', item: 'Description', qty: 'Qty', price: 'Unit (€)', subtotal: 'Subtotal', total: 'Total incl. VAT', issue: 'Fiscalize & Save', download: 'Export invoice', history: 'Fiscalized invoices', preview: 'Fiscalized Invoice', nivf: 'NIVF Code' },
  de: { title: 'Live-Rechnungs-Fiskalisierung', client: 'Kundenname', nipt: 'Steuer-ID / NIPT', vat: 'MwSt.-Satz', addLine: 'Position hinzufügen', item: 'Beschreibung', qty: 'Menge', price: 'Preis (€)', subtotal: 'Netto', total: 'Brutto gesamt', issue: 'Fiskalisieren & Speichern', download: 'Rechnung exportieren', history: 'Fiskalisierte Rechnungen', preview: 'Fiskalisierte Rechnung', nivf: 'NIVF-Code' },
  it: { title: 'Fiskalizzatore Fatture Live', client: 'Nome cliente', nipt: 'Partita IVA / NIPT', vat: 'Aliquota IVA', addLine: 'Aggiungi riga', item: 'Descrizione', qty: 'Qtà', price: 'Prezzo (€)', subtotal: 'Imponibile', total: 'Totale con IVA', issue: 'Fiscalizza & Salva', download: 'Esporta fattura', history: 'Fatture fiscalizzate', preview: 'Fattura Fiscalizzata', nivf: 'Codice NIVF' },
  fr: { title: 'Fiscalisateur de Factures Live', client: 'Nom du client', nipt: 'N° Fiscal / NIPT', vat: 'Taux TVA', addLine: 'Ajouter une ligne', item: 'Description', qty: 'Qté', price: 'Prix (€)', subtotal: 'HT', total: 'Total TTC', issue: 'Fiscaliser & Sauvegarder', download: 'Exporter la facture', history: 'Factures fiscalisées', preview: 'Facture Fiscalisée', nivf: 'Code NIVF' },
  es: { title: 'Fiscalizador de Facturas en Vivo', client: 'Nombre del cliente', nipt: 'NIF / NIPT', vat: 'IVA', addLine: 'Añadir línea', item: 'Descripción', qty: 'Cant.', price: 'Precio (€)', subtotal: 'Base', total: 'Total con IVA', issue: 'Fiscalizar y Guardar', download: 'Exportar factura', history: 'Facturas fiscalizadas', preview: 'Factura Fiscalizada', nivf: 'Código NIVF' },
};

function makeQrMatrix(seed: string): boolean[][] {
  const size = 15;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const grid: boolean[][] = [];
  for (let r = 0; r < size; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < size; c++) {
      const inCorner =
        (r < 5 && c < 5) ||
        (r < 5 && c >= size - 5) ||
        (r >= size - 5 && c < 5);
      if (inCorner) {
        const lr = r >= size - 5 ? r - (size - 5) : r;
        const lc = c >= size - 5 ? c - (size - 5) : c;
        row.push(lr === 0 || lr === 4 || lc === 0 || lc === 4 || (lr === 2 && lc === 2));
      } else {
        hash = Math.imul(hash ^ (r * 31 + c * 17), 16777619);
        row.push((hash >>> 0) % 2 === 0);
      }
    }
    grid.push(row);
  }
  return grid;
}

export function FiscalInvoiceTool({ lang }: { lang: LangCode }) {
  const t = LABELS[lang];
  const [client, setClient] = useState('Nora Commerce Sh.p.k.');
  const [nipt, setNipt] = useState('K81920412B');
  const [vatRate, setVatRate] = useState(18);
  const [lines, setLines] = useState<InvoiceLine[]>([
    { id: '1', desc: 'Abonim Webora B2B', qty: 1, unitPrice: 190 },
    { id: '2', desc: 'Konfigurim API & ERP', qty: 2, unitPrice: 140 },
  ]);
  const [saved, setSaved] = useState<SavedInvoice[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [activeNivf, setActiveNivf] = useState('8F4B-2C91-0E12-APEX');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved.slice(0, 6)));
    } catch {
      // ignore quota errors
    }
  }, [saved]);

  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + Math.max(0, l.qty) * Math.max(0, l.unitPrice), 0),
    [lines]
  );
  const vatAmount = subtotal * (vatRate / 100);
  const total = subtotal + vatAmount;
  const qr = useMemo(() => makeQrMatrix(`${activeNivf}|${nipt}|${total.toFixed(2)}`), [activeNivf, nipt, total]);

  const updateLine = (id: string, patch: Partial<InvoiceLine>) => {
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  };

  const addLine = () => {
    setLines((prev) => [...prev, { id: `${Date.now()}`, desc: 'Shërbim shtesë', qty: 1, unitPrice: 95 }]);
  };

  const handleIssue = () => {
    const code = `${Math.random().toString(16).slice(2, 6).toUpperCase()}-${Math.random()
      .toString(16)
      .slice(2, 6)
      .toUpperCase()}-${Date.now().toString(36).slice(-4).toUpperCase()}-APEX`;
    setActiveNivf(code);
    const entry: SavedInvoice = {
      nivf: code,
      client: client.trim() || 'Client',
      nipt: nipt.trim() || 'N/A',
      total,
      vat: vatAmount,
      date: new Date().toLocaleDateString(),
    };
    setSaved((prev) => [entry, ...prev.slice(0, 5)]);
  };

  const handleDownload = () => {
    const content = [
      `APEX FISKALIZIMI — ${t.preview}`,
      `${t.nivf}: ${activeNivf}`,
      `${t.client}: ${client}`,
      `${t.nipt}: ${nipt}`,
      '--------------------------------',
      ...lines.map((l) => `${l.desc} | x${l.qty} | €${l.unitPrice.toFixed(2)} = €${(l.qty * l.unitPrice).toFixed(2)}`),
      '--------------------------------',
      `${t.subtotal}: €${subtotal.toFixed(2)}`,
      `${t.vat} (${vatRate}%): €${vatAmount.toFixed(2)}`,
      `${t.total}: €${total.toFixed(2)}`,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${activeNivf}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display font-bold text-xl text-[#1e1b2e] dark:text-white">{t.title}</h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#e9d5ff] dark:border-[#2d2750] text-sm font-medium text-[#1e1b2e] dark:text-[#e9e4ff] hover:border-[#6366f1] cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{t.download}</span>
          </button>
          <button
            type="button"
            onClick={handleIssue}
            className="px-5 py-2 rounded-full bg-[#6366f1] hover:bg-[#4f46e5] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {t.issue}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-mono-label text-[11px] uppercase text-[#645e78] dark:text-[#a8a1c7] mb-1">
                {t.client}
              </label>
              <input
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-[#1e1b2e] dark:text-white"
              />
            </div>
            <div>
              <label className="block font-mono-label text-[11px] uppercase text-[#645e78] dark:text-[#a8a1c7] mb-1">
                {t.nipt}
              </label>
              <input
                type="text"
                value={nipt}
                onChange={(e) => setNipt(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-sm font-mono-label text-[#1e1b2e] dark:text-white"
              />
            </div>
            <div>
              <label className="block font-mono-label text-[11px] uppercase text-[#645e78] dark:text-[#a8a1c7] mb-1">
                {t.vat}
              </label>
              <select
                value={vatRate}
                onChange={(e) => setVatRate(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-[#f5f0ff] dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-[#1e1b2e] dark:text-white"
              >
                <option value={0}>0%</option>
                <option value={8}>8%</option>
                <option value={18}>18%</option>
                <option value={20}>20%</option>
              </select>
            </div>
          </div>

          <div className="space-y-2.5">
            {lines.map((line) => (
              <div
                key={line.id}
                className="grid grid-cols-12 gap-2 items-center p-2.5 rounded-xl bg-[#f5f0ff]/70 dark:bg-[#1a1730] border border-[#e9d5ff] dark:border-[#2d2750]"
              >
                <input
                  type="text"
                  value={line.desc}
                  onChange={(e) => updateLine(line.id, { desc: e.target.value })}
                  aria-label={t.item}
                  className="col-span-12 sm:col-span-6 px-3 py-1.5 rounded-lg bg-white dark:bg-[#0e0c1a] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-[#1e1b2e] dark:text-white"
                />
                <input
                  type="number"
                  min={1}
                  value={line.qty}
                  onChange={(e) => updateLine(line.id, { qty: Math.max(1, Number(e.target.value)) })}
                  aria-label={t.qty}
                  className="col-span-4 sm:col-span-2 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#0e0c1a] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-center tabular-nums text-[#1e1b2e] dark:text-white"
                />
                <input
                  type="number"
                  min={0}
                  step="0.5"
                  value={line.unitPrice}
                  onChange={(e) => updateLine(line.id, { unitPrice: Math.max(0, Number(e.target.value)) })}
                  aria-label={t.price}
                  className="col-span-6 sm:col-span-3 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#0e0c1a] border border-[#e9d5ff] dark:border-[#2d2750] text-sm text-right tabular-nums text-[#1e1b2e] dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setLines((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== line.id) : prev))}
                  className="col-span-2 sm:col-span-1 flex items-center justify-center p-1.5 text-[#645e78] hover:text-rose-500 cursor-pointer"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addLine}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6366f1] dark:text-[#a5b4fc] hover:underline cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{t.addLine}</span>
          </button>
        </div>

        {/* Live Fiscal Receipt Preview */}
        <div className="rounded-2xl p-5 bg-white dark:bg-[#0e0c1a] border border-[#c7d2fe] dark:border-[#3730a3] shadow-sm flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-label text-[11px] uppercase text-[#6366f1] dark:text-[#a5b4fc] font-semibold">
                {t.preview}
              </span>
              <span className="font-mono-label text-[11px] text-emerald-600 dark:text-emerald-400">OK</span>
            </div>
            <div>
              <div className="font-display font-bold text-base text-[#1e1b2e] dark:text-white truncate">{client}</div>
              <div className="font-mono-label text-xs text-[#645e78] dark:text-[#a8a1c7]">NIPT: {nipt}</div>
            </div>
            <div className="border-t border-dashed border-[#c7d2fe] dark:border-[#2e2852] pt-3 space-y-1.5 text-xs">
              <div className="flex justify-between text-[#645e78] dark:text-[#a8a1c7]">
                <span>{t.subtotal}</span>
                <span className="tabular-nums font-mono-label">€{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#645e78] dark:text-[#a8a1c7]">
                <span>TVSH ({vatRate}%)</span>
                <span className="tabular-nums font-mono-label">€{vatAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-display font-bold text-lg text-[#1e1b2e] dark:text-white pt-1.5">
                <span>{t.total}</span>
                <span className="tabular-nums">€{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-3 border-t border-dashed border-[#c7d2fe] dark:border-[#2e2852]">
            <svg viewBox="0 0 15 15" className="w-16 h-16 shrink-0 rounded bg-white p-1 border border-[#e9d5ff]" aria-label="QR Code">
              {qr.map((row, rIdx) =>
                row.map((cell, cIdx) =>
                  cell ? <rect key={`${rIdx}-${cIdx}`} x={cIdx} y={rIdx} width="1" height="1" fill="#1e1b2e" /> : null
                )
              )}
            </svg>
            <div className="min-w-0">
              <div className="font-mono-label text-[10px] uppercase text-[#645e78] dark:text-[#a8a1c7]">{t.nivf}</div>
              <div className="font-mono-label text-xs font-semibold text-[#1e1b2e] dark:text-white break-all">
                {activeNivf}
              </div>
            </div>
          </div>
        </div>
      </div>

      {saved.length > 0 && (
        <div>
          <p className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-2">{t.history}</p>
          <div className="overflow-x-auto rounded-xl border border-[#ede5ff] dark:border-[#272244]">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#f5f0ff] dark:bg-[#1a1730] text-[#645e78] dark:text-[#a8a1c7] font-mono-label uppercase">
                <tr>
                  <th className="px-4 py-2.5">{t.nivf}</th>
                  <th className="px-4 py-2.5">{t.client}</th>
                  <th className="px-4 py-2.5">{t.nipt}</th>
                  <th className="px-4 py-2.5 text-right">{t.total}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ede5ff] dark:divide-[#272244] bg-white dark:bg-[#131122]">
                {saved.map((inv) => (
                  <tr key={inv.nivf}>
                    <td className="px-4 py-2.5 font-mono-label text-[#6366f1] dark:text-[#a5b4fc]">{inv.nivf}</td>
                    <td className="px-4 py-2.5 font-medium text-[#1e1b2e] dark:text-white">{inv.client}</td>
                    <td className="px-4 py-2.5 font-mono-label text-[#645e78] dark:text-[#a8a1c7]">{inv.nipt}</td>
                    <td className="px-4 py-2.5 text-right font-mono-label font-semibold tabular-nums text-[#1e1b2e] dark:text-white">
                      €{inv.total.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
