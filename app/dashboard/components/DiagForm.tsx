"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function DiagForm() {
  const [query, setQuery] = useState('Car stalls at idle P0171');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(null); setData(null);
    try {
      const res = await fetch('/api/assist/query', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query }) });
      if (!res.ok) throw new Error('Request failed');
      setData(await res.json());
    } catch (err: any) {
      setError(err?.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border p-5 bg-white">
      <form onSubmit={submit} className="grid md:grid-cols-[1fr_auto] gap-3">
        <label className="sr-only" htmlFor="q">Diagnostic question</label>
        <input id="q" className="w-full rounded-lg border px-4 py-3 focus-visible:ring-2" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Describe the symptom or DTC..." />
        <button className="rounded-lg bg-primary text-white px-5 py-3 focus-visible:ring-2 disabled:opacity-50" disabled={loading}>Ask</button>
      </form>

      <div className="mt-4">
        {loading && (
          <div className="animate-pulse space-y-3" role="status" aria-live="polite">
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
            <div className="h-4 bg-gray-200 rounded w-4/6" />
          </div>
        )}

        {error && (
          <div className="text-red-700 bg-red-50 border border-red-200 rounded p-3">{error}</div>
        )}

        {data && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <h3 className="text-lg font-semibold">Suggested Steps</h3>
            <ol className="list-decimal pl-5 mt-2 space-y-1">
              {data.steps?.map((s: any, i: number) => (
                <li key={i}><span className="font-medium">{s.title}:</span> {s.detail}</li>
              ))}
            </ol>
            <h4 className="mt-4 font-semibold">Citations</h4>
            <ul className="list-disc pl-5 mt-1">
              {data.citations?.map((c: any, i: number) => (
                <li key={i}><a className="text-primary hover:underline" target="_blank" rel="noreferrer" href={c.url}>{c.source}</a></li>
              ))}
            </ul>
            <div className="mt-2 text-sm text-gray-600">Safety: {data.safety?.join(', ')} • Confidence: {(data.confidence * 100).toFixed(0)}%</div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
