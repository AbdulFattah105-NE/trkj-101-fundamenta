import { useCallback, useEffect, useState } from 'react';
import { ArrowUp, Award, Cpu, FlaskConical, Sparkles } from 'lucide-react';
import { ComparisonSection } from './components/ComparisonSection';
import { GlossarySection } from './components/GlossarySection';
import { HeroSection } from './components/HeroSection';
import { MythsAndCareers } from './components/MythsAndCareers';
import { Navbar } from './components/Navbar';
import { ReadinessQuiz } from './components/ReadinessQuiz';
import { Lab1Hardware } from './components/labs/Lab1Hardware';
import { Lab2Network } from './components/labs/Lab2Network';
import { Lab3Protocols } from './components/labs/Lab3Protocols';
import { Lab4Security } from './components/labs/Lab4Security';
import { Lab5ServerCloud } from './components/labs/Lab5ServerCloud';
import type { LabId } from './data/trkjData';

const LAB_JUMP_LINKS: { id: LabId; num: string; label: string }[] = [
  { id: 'hardware', num: '01', label: 'Hardware & OS' },
  { id: 'network', num: '02', label: 'IP, DNS & Router' },
  { id: 'protocols', num: '03', label: 'TCP/UDP & Ping' },
  { id: 'security', num: '04', label: 'Keamanan Siber' },
  { id: 'cloud', num: '05', label: 'Server & Cloud' },
];

export function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [completedLabs, setCompletedLabs] = useState<Set<LabId>>(() => new Set());

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const markLabDone = useCallback((id: LabId) => {
    setCompletedLabs((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  const allDone = completedLabs.size === 5;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        completedLabs={completedLabs}
      />

      <main>
        <HeroSection />

        <ComparisonSection />

        {/* 5 Interactive Fundamental Labs */}
        <section
          id="lab-fundamental"
          className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-950"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  <FlaskConical className="h-3.5 w-3.5" />
                  Belajar Sambil Mencoba
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                  5 Pilar Fundamental TRKJ + Lab Simulasi Interaktif
                </h2>
                <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
                  Jangan cuma dibaca! Geser slider, kirim paket data, uji firewall, dan coba
                  terminal Linux di bawah. Setiap kali mencoba, progress eksplorasimu otomatis
                  tercatat!
                </p>
              </div>

              {/* Jump pills */}
              <div className="flex flex-wrap gap-2">
                {LAB_JUMP_LINKS.map((item) => {
                  const done = completedLabs.has(item.id);
                  return (
                    <a
                      key={item.id}
                      href={`#lab-${item.id}`}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                        done
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      <span className="font-mono text-[11px] opacity-75">{item.num}</span>
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            {allDone && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-300 bg-gradient-to-r from-emerald-50 to-teal-50 p-4 text-emerald-950 shadow-sm dark:border-emerald-800 dark:from-emerald-950/60 dark:to-teal-950/60 dark:text-emerald-100">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <Award className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold sm:text-base">
                      Luar Biasa! Semua 5 Lab Fundamental TRKJ Sudah Kamu Coba!
                    </p>
                    <p className="text-xs opacity-90">
                      Sekarang kamu sudah punya gambaran nyata tentang isi kuliah TRKJ dari nol.
                      Lanjut cek mitos &amp; cocoklogi di bawah!
                    </p>
                  </div>
                </div>
                <a
                  href="#kuis-cocok"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Cek Cocoklogi Kamu
                </a>
              </div>
            )}

            <div className="mt-8 space-y-10">
              <Lab1Hardware
                completed={completedLabs.has('hardware')}
                onInteract={() => markLabDone('hardware')}
              />
              <Lab2Network
                completed={completedLabs.has('network')}
                onInteract={() => markLabDone('network')}
              />
              <Lab3Protocols
                completed={completedLabs.has('protocols')}
                onInteract={() => markLabDone('protocols')}
              />
              <Lab4Security
                completed={completedLabs.has('security')}
                onInteract={() => markLabDone('security')}
              />
              <Lab5ServerCloud
                completed={completedLabs.has('cloud')}
                onInteract={() => markLabDone('cloud')}
              />
            </div>
          </div>
        </section>

        <MythsAndCareers />

        <ReadinessQuiz />

        <GlossarySection />
      </main>

      <footer className="border-t border-slate-200 bg-slate-100/70 py-10 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Cpu className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                TRKJ.101 — Gerbang Kenalan Jurusan Teknik Rekayasa Komputer &amp; Jaringan
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Dibuat dengan analogi sederhana agar siapapun bisa paham sebelum kuliah.
              </p>
            </div>
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            Kembali ke Atas
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
