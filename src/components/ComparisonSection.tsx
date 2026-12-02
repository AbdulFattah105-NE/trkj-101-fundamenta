import { useState } from 'react';
import { Check, Compass, Layers } from 'lucide-react';
import { MAJOR_COMPARISONS } from '../data/trkjData';

export function ComparisonSection() {
  const [selectedId, setSelectedId] = useState<string>('trkj');
  const selected = MAJOR_COMPARISONS.find((m) => m.id === selectedId) ?? MAJOR_COMPARISONS[0];

  return (
    <section
      id="beda-jurusan"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
            <Compass className="h-3.5 w-3.5" />
            Biar Nggak Salah Jurusan
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Bedanya TRKJ sama Teknik Informatika, Sistem Informasi, dan TKJ SMK apa sih?
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Banyak orang mengira semua jurusan komputer itu sama-sama &ldquo;bikin aplikasi&rdquo;
            atau &ldquo;servis laptop&rdquo;. Padahal perannya di Kota Digital berbeda jauh! Pilih
            jurusan di bawah untuk melihat perbandingannya.
          </p>
        </div>

        {/* Interactive Selector Tabs */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MAJOR_COMPARISONS.map((major) => {
            const active = major.id === selectedId;
            return (
              <button
                key={major.id}
                type="button"
                onClick={() => setSelectedId(major.id)}
                className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? 'border-indigo-600 bg-indigo-50/70 shadow-md ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/40'
                    : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:hover:bg-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        major.highlight
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {major.level}
                    </span>
                    {active && <Check className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />}
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold text-slate-900 dark:text-white">
                    {major.name}
                  </h3>
                </div>
                <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {major.tagline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Detailed Comparison Card */}
        <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                <Layers className="h-4 w-4" />
                Analogi Peran di Kota Digital
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                {selected.name}
              </h3>
              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
                <p className="text-xs font-bold tracking-wide text-amber-800 uppercase dark:text-amber-300">
                  Bayangkan Seperti Ini:
                </p>
                <p className="mt-1.5 text-sm leading-relaxed font-medium text-amber-950 dark:text-amber-100">
                  &ldquo;{selected.analogy}&rdquo;
                </p>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <span>Porsi Praktik Lab vs Teori Kelas</span>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">
                    ~{selected.practiceRatio}% Praktik
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 transition-all duration-500"
                    style={{ width: `${selected.practiceRatio}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-bold text-slate-400 uppercase">Fokus Belajar Utama</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {selected.focus}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-bold text-slate-400 uppercase">Porsi Ngoding (Coding)</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {selected.codingPortion}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-bold text-slate-400 uppercase">Contoh Proyek Kuliah</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {selected.sampleProject}
                </p>
              </div>

              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
                <p className="text-xs font-bold text-indigo-600 uppercase dark:text-indigo-400">
                  Paling Cocok Untuk Siapa?
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  {selected.idealFor}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
