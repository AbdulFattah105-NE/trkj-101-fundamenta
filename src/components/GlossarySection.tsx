import { useState } from 'react';
import { BookMarked, Search } from 'lucide-react';
import { GLOSSARY_ITEMS } from '../data/trkjData';

const CATEGORIES = ['Semua', 'Hardware', 'Jaringan', 'Keamanan', 'Cloud & Server'] as const;

export function GlossarySection() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Semua');

  const filtered = GLOSSARY_ITEMS.filter((item) => {
    const matchCat = category === 'Semua' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchText =
      !q ||
      item.term.toLowerCase().includes(q) ||
      item.analogy.toLowerCase().includes(q) ||
      item.definition.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  return (
    <section id="kamus" className="bg-white py-16 sm:py-20 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <BookMarked className="h-3.5 w-3.5 text-indigo-500" />
              Kamus Bahasa Manusia
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Istilah Asing TRKJ Diterjemahkan Jadi Bahasa Sehari-hari
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
              Nggak usah dihafal! Cari kapan saja kalau lupa arti istilah seperti DNS, Ping, atau
              Docker.
            </p>
          </div>

          <div className="w-full max-w-sm">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari istilah (mis: DNS, RAM, Firewall)..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                category === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
            Istilah &ldquo;{query}&rdquo; tidak ditemukan. Coba kata kunci lain seperti &ldquo;IP&rdquo;,
            &ldquo;Server&rdquo;, atau &ldquo;Bandwidth&rdquo;.
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <div
                key={item.term}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-5 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {item.term}
                    </h3>
                    <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-indigo-600 shadow-2xs dark:bg-slate-800 dark:text-indigo-400">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-2.5 rounded-xl bg-amber-50/90 px-3 py-2 text-xs font-semibold text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
                    Analogi: {item.analogy}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.definition}
                  </p>
                </div>
                <p className="mt-3 border-t border-slate-200/80 pt-2.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <strong>Contoh:</strong> {item.example}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
