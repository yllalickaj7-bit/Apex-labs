import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';
import type { LangCode } from '../../types/app';

interface EndpointDef {
  id: string;
  method: 'GET' | 'POST';
  path: string;
  defaultBody: string;
  response: string;
  latency: number;
}

const ENDPOINTS: EndpointDef[] = [
  {
    id: 'fiscal',
    method: 'POST',
    path: '/v1/fiscal/invoices',
    defaultBody: `{
  "nipt": "K81920412B",
  "currency": "EUR",
  "total": 149.50,
  "vat_rate": 18
}`,
    response: `{
  "status": "fiscalized",
  "nivf": "8f4b2c91-0e12-4a8d-9310-apex",
  "qr_url": "https://verify.apexlabs.io/8f4b2c91",
  "signed_at": "2026-12-23T18:30:14Z",
  "latency_ms": 14
}`,
    latency: 14,
  },
  {
    id: 'sync',
    method: 'GET',
    path: '/v1/b2b/inventory?warehouse=PRN-01',
    defaultBody: '',
    response: `{
  "warehouse": "PRN-01",
  "skus_updated": 1420,
  "low_stock_alerts": 7,
  "erp_status": "synchronized",
  "latency_ms": 22
}`,
    latency: 22,
  },
  {
    id: 'booking',
    method: 'POST',
    path: '/v1/bookings/reserve',
    defaultBody: `{
  "service_id": "dental-checkup",
  "slot": "2026-12-28T10:30:00Z",
  "customer_email": "klient@kompania.com"
}`,
    response: `{
  "booking_id": "BK-90482",
  "state": "confirmed",
  "sms_sent": true,
  "calendar_synced": true,
  "latency_ms": 19
}`,
    latency: 19,
  },
  {
    id: 'webhook',
    method: 'POST',
    path: '/v1/webhooks/dispatch',
    defaultBody: `{
  "event": "invoice.paid",
  "target": "https://erp.partner.io/hook"
}`,
    response: `{
  "delivery_id": "wh_771a9f",
  "http_status": 200,
  "retries": 0,
  "latency_ms": 11
}`,
    latency: 11,
  },
];

const LABELS: Record<LangCode, { title: string; send: string; body: string; resp: string; snippet: string; log: string; copy: string; copied: string }> = {
  sq: { title: 'Live API Playground & Gjenerator Kodi', send: 'Dërgo kërkesën', body: 'Payload i kërkesës (JSON)', resp: 'Përgjigja e serverit', snippet: 'Gjenerator kodi', log: 'Historia e thirrjeve', copy: 'Kopjo', copied: 'U kopjua' },
  en: { title: 'Live API Playground & Code Generator', send: 'Send request', body: 'Request payload (JSON)', resp: 'Server response', snippet: 'Code snippet', log: 'Request history', copy: 'Copy', copied: 'Copied' },
  de: { title: 'Live API Playground & Code-Generator', send: 'Anfrage senden', body: 'Request-Payload (JSON)', resp: 'Serverantwort', snippet: 'Code-Snippet', log: 'Aufrufverlauf', copy: 'Kopieren', copied: 'Kopiert' },
  it: { title: 'Live API Playground & Generatore Codice', send: 'Invia richiesta', body: 'Payload richiesta (JSON)', resp: 'Risposta server', snippet: 'Snippet codice', log: 'Cronologia chiamate', copy: 'Copia', copied: 'Copiato' },
  fr: { title: 'Live API Playground & Générateur de Code', send: 'Envoyer la requête', body: 'Corps de requête (JSON)', resp: 'Réponse serveur', snippet: 'Extrait de code', log: 'Historique', copy: 'Copier', copied: 'Copié' },
  es: { title: 'Live API Playground & Generador de Código', send: 'Enviar petición', body: 'Cuerpo JSON', resp: 'Respuesta del servidor', snippet: 'Código', log: 'Historial', copy: 'Copiar', copied: 'Copiado' },
};

export function ShegaApiPlayground({ lang }: { lang: LangCode }) {
  const t = LABELS[lang];
  const [activeId, setActiveId] = useState(ENDPOINTS[0].id);
  const [bodyText, setBodyText] = useState(ENDPOINTS[0].defaultBody);
  const [codeLang, setCodeLang] = useState<'curl' | 'js' | 'py'>('curl');
  const [running, setRunning] = useState(false);
  const [responseText, setResponseText] = useState(ENDPOINTS[0].response);
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<Array<{ id: string; method: string; path: string; ms: number; time: string }>>([
    { id: 'init-1', method: 'POST', path: '/v1/fiscal/invoices', ms: 14, time: '18:30:14' },
  ]);

  const ep = ENDPOINTS.find((e) => e.id === activeId) ?? ENDPOINTS[0];

  const handleSelectEndpoint = (next: EndpointDef) => {
    setActiveId(next.id);
    setBodyText(next.defaultBody);
    setResponseText(next.response);
  };

  const handleSend = () => {
    setRunning(true);
    const jitter = Math.floor(Math.random() * 6) - 2;
    const ms = Math.max(8, ep.latency + jitter);
    window.setTimeout(() => {
      setResponseText(ep.response.replace(/"latency_ms":\s*\d+/, `"latency_ms": ${ms}`));
      const now = new Date();
      const time = now.toTimeString().slice(0, 8);
      setLogs((prev) => [{ id: `${Date.now()}`, method: ep.method, path: ep.path, ms, time }, ...prev.slice(0, 4)]);
      setRunning(false);
    }, 220);
  };

  const codeSnippet =
    codeLang === 'curl'
      ? `curl -X ${ep.method} "https://api.apexlabs.io${ep.path}" \\\n  -H "Authorization: Bearer <TOKEN>" \\\n  -H "Content-Type: application/json"${
          ep.method === 'POST' ? ` \\\n  -d '${bodyText.replace(/\n\s*/g, ' ')}'` : ''
        }`
      : codeLang === 'js'
      ? `const res = await fetch("https://api.apexlabs.io${ep.path}", {\n  method: "${ep.method}",\n  headers: {\n    Authorization: "Bearer <TOKEN>",\n    "Content-Type": "application/json",\n  },${
          ep.method === 'POST' ? `\n  body: JSON.stringify(${bodyText || '{}'}),` : ''
        }\n});\nconst data = await res.json();`
      : `import requests\n\nres = requests.${ep.method.toLowerCase()}(\n    "https://api.apexlabs.io${ep.path}",\n    headers={"Authorization": "Bearer <TOKEN>"},${
          ep.method === 'POST' ? `\n    json=${bodyText || '{}'},` : ''
        }\n)\nprint(res.json())`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display font-bold text-xl text-[#1e1b2e] dark:text-white">{t.title}</h3>
        <button
          type="button"
          onClick={handleSend}
          disabled={running}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#d946ef] hover:bg-[#c026d3] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
        >
          <Play className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{running ? '...' : t.send}</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {ENDPOINTS.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectEndpoint(item)}
              className={`px-3.5 py-2 rounded-xl font-mono-label text-xs border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#d946ef] border-[#d946ef] text-white'
                  : 'bg-[#f5f0ff] dark:bg-[#1a1730] border-[#e9d5ff] dark:border-[#2d2750] text-[#1e1b2e] dark:text-[#d6cff7] hover:border-[#d946ef]'
              }`}
            >
              <span className="font-bold mr-1.5">{item.method}</span>
              {item.path}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl p-4 bg-[#f5f0ff] dark:bg-[#161328] border border-[#e9d5ff] dark:border-[#2d2750]">
          <div className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-2">
            {t.body}
          </div>
          {ep.method === 'POST' ? (
            <textarea
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              rows={6}
              className="w-full rounded-xl p-3 bg-white dark:bg-[#0e0c1a] border border-[#e9d5ff] dark:border-[#2d2750] font-mono-label text-xs text-[#1e1b2e] dark:text-[#e9e4ff] focus:outline-none focus:ring-2 focus:ring-[#d946ef]/40"
            />
          ) : (
            <div className="h-[132px] flex items-center justify-center rounded-xl bg-white/70 dark:bg-[#0e0c1a] text-xs font-mono-label text-[#645e78] dark:text-[#a8a1c7]">
              GET · Query parameters embedded in path
            </div>
          )}
        </div>

        <div className="rounded-2xl p-4 bg-[#120f24] text-[#ede9fe] border border-[#2d2750]">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono-label text-xs uppercase text-[#f0abfc]">{t.resp}</span>
            <span className="font-mono-label text-xs text-emerald-400">200 OK</span>
          </div>
          <pre className="font-mono-label text-xs leading-relaxed overflow-x-auto p-3 rounded-xl bg-black/30">
            {responseText}
          </pre>
        </div>
      </div>

      <div className="rounded-2xl p-4 bg-[#f5f0ff] dark:bg-[#161328] border border-[#e9d5ff] dark:border-[#2d2750]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mr-2">
              {t.snippet}
            </span>
            {(['curl', 'js', 'py'] as const).map((cl) => (
              <button
                key={cl}
                type="button"
                onClick={() => setCodeLang(cl)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono-label uppercase cursor-pointer transition-colors ${
                  codeLang === cl
                    ? 'bg-[#7c3aed] text-white'
                    : 'bg-white dark:bg-[#0e0c1a] text-[#645e78] dark:text-[#a8a1c7]'
                }`}
              >
                {cl}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-[#0e0c1a] border border-[#e9d5ff] dark:border-[#2d2750] text-xs font-medium text-[#7c3aed] dark:text-[#c4b5fd] cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>{copied ? t.copied : t.copy}</span>
          </button>
        </div>
        <pre className="p-4 rounded-xl bg-[#120f24] text-[#e9e4ff] font-mono-label text-xs overflow-x-auto leading-relaxed">
          {codeSnippet}
        </pre>
      </div>

      <div>
        <p className="font-mono-label text-xs uppercase text-[#645e78] dark:text-[#a8a1c7] mb-2">{t.log}</p>
        <div className="divide-y divide-[#ede5ff] dark:divide-[#272244] rounded-xl border border-[#ede5ff] dark:border-[#272244] overflow-hidden">
          {logs.map((entry) => (
            <div
              key={entry.id}
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs font-mono-label bg-white dark:bg-[#131122]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-[#d946ef] font-bold">{entry.method}</span>
                <span className="text-[#1e1b2e] dark:text-[#e9e4ff] truncate">{entry.path}</span>
              </div>
              <div className="flex items-center gap-4 text-[#645e78] dark:text-[#a8a1c7] tabular-nums">
                <span className="text-emerald-600 dark:text-emerald-400">200 OK</span>
                <span>{entry.ms}ms</span>
                <span>{entry.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
