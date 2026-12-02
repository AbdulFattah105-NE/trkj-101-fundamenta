import { CheckCircle2, Cpu, Moon, Sun, Sparkles } from 'lucide-react';
import type { LabId } from '../data/trkjData';

interface NavbarProps {
  darkMode: boolean;
  onToggleDark: () => void;
  completedLabs: Set<LabId>;
}

const NAV_LINKS = [
  { href: '#kota-pintar', label: 'Konsep Kota' },
  { href: '#beda-jurusan', label: 'Beda Jurusan' },
  { href: '#lab-fundamental', label: '5 Lab Interaktif' },
  { href: '#mitos-karir', label: 'Mitos & Karir' },
  { href: '#kuis-cocok', label: 'Cek Cocoklogi' },
  { href: '#kamus', label: 'Kamus Awam' },
];

export function Navbar({ darkMode, onToggleDark, completedLabs }: NavbarProps) {
  const count = completedLabs.size;
  const pct = (count / 5) * 100;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl transition-colors dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-2.5 text-slate-900 transition hover:opacity-85 dark:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-sm shadow-indigo-500/25">
            <Cpu className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5 font-display text-base font-bold tracking-tight">
              TRKJ<span className="text-indigo-600 dark:text-indigo-400">.101</span>
            </div>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Paham dari Nol
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#lab-fundamental"
            title="Progress eksplorasi laboratorium interaktif"
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {count === 5 ? (
              <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5 text-indigo-500" />
            )}
            <span className="hidden sm:inline">Eksplorasi Lab:</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">{count}/5</span>
            <span className="hidden h-1.5 w-12 overflow-hidden rounded-full bg-slate-200 sm:inline-block dark:bg-slate-700">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </span>
          </a>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={darkMode ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
