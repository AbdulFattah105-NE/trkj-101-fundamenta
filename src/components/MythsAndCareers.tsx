import { useState } from 'react';
import { Briefcase, CheckCircle2, ChevronDown, ChevronUp, ShieldAlert, Sparkles } from 'lucide-react';
import { CAREER_PATHS, MYTHS_AND_FACTS } from '../data/trkjData';

const CAREER_COLORS: Record<string, string> = {
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-900',
  rose: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900',
  amber: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900',
  sky: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-900',
  violet: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-900',
};

export function MythsAndCareers() {
  const [openMythIds, setOpenMythIds] = useState<number[]>([1, 2]);

  const toggleMyth = (id: number) => {
    setOpenMythIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <section
      id="mitos-karir"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Myths vs Facts */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
            <ShieldAlert className="h-3.5 w-3.5" />
            Bongkar Salah Kaprah
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Mitos vs Fakta Sebelum Masuk Jurusan TRKJ
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Banyak calon mahasiswa ragu mendaftar karena termakan kabar angin. Klik setiap kartu
            mitos di bawah untuk membongkar faktanya!
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {MYTHS_AND_FACTS.map((item) => {
            const open = openMythIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <button
                  type="button"
                  onClick={() => toggleMyth(item.id)}
                  className="flex w-full items-start justify-between gap-3 p-5 text-left"
                >
                  <div>
                    <span className="inline-block rounded-md bg-rose-100 px-2 py-0.5 text-[10px] font-bold tracking-wider text-rose-700 uppercase dark:bg-rose-950 dark:text-rose-300">
                      Mitos #{item.id}
                    </span>
                    <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                      {item.myth}
                    </h3>
                  </div>
                  <span className="mt-1 shrink-0 rounded-lg bg-white p-1.5 text-slate-500 shadow-xs dark:bg-slate-800 dark:text-slate-300">
                    {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </span>
                </button>

                {open && (
                  <div className="border-t border-slate-200/80 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <div className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                        <strong className="text-emerald-700 dark:text-emerald-400">Fakta: </strong>
                        {item.fact}
                      </div>
                    </div>
                    <p className="mt-2.5 rounded-xl bg-amber-50/80 px-3 py-2 text-xs leading-relaxed text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
                      <strong>Analogi:</strong> {item.analogy}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Career Paths */}
        <div className="mt-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
              <Briefcase className="h-3.5 w-3.5" />
              Masa Depan Lulusan
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Lulus dari TRKJ Bisa Kerja Jadi Apa?
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Selama bank, kampus, startup, rumah sakit, dan pemerintah masih memakai internet dan
              server, lulusan TRKJ selalu dicari. Ini 6 profesi utamanya dengan analogi sederhana:
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAREER_PATHS.map((career) => (
              <div
                key={career.title}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold ${
                      CAREER_COLORS[career.color] ?? CAREER_COLORS.indigo
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    {career.badge}
                  </span>

                  <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {career.title}
                  </h3>

                  <p className="mt-2.5 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">Analogi: </strong>
                    {career.analogy}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {career.dailyWork}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {career.keySkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
