import { useState } from 'react';
import {
  ArrowDown,
  Building2,
  Cpu,
  Globe2,
  Lightbulb,
  Network,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { SMART_CITY_LAYERS, type LabId } from '../data/trkjData';

const LAYER_ICONS: Record<LabId, typeof Cpu> = {
  hardware: Cpu,
  network: Network,
  protocols: Zap,
  security: ShieldCheck,
  cloud: Building2,
};

export function HeroSection() {
  const [activeLayer, setActiveLayer] = useState<LabId>('network');
  const current = SMART_CITY_LAYERS.find((l) => l.id === activeLayer) ?? SMART_CITY_LAYERS[1];

  return (
    <section
      id="kota-pintar"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-indigo-50/70 via-white to-slate-50 pt-10 pb-16 sm:pt-14 sm:pb-20 dark:border-slate-800/80 dark:from-indigo-950/30 dark:via-slate-950 dark:to-slate-950"
    >
      {/* Subtle decorative glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Panduan Interaktif untuk Orang Awam & Calon Mahasiswa
            </div>

            <h1 className="mt-5 font-display text-3xl leading-[1.12] font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Mau Masuk Jurusan{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-cyan-400">
                TRKJ
              </span>
              ? Pahami dari Nol Lewat Analogi!
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              <strong className="font-semibold text-slate-900 dark:text-white">
                TRKJ (Teknologi / Teknik Rekayasa Komputer &amp; Jaringan)
              </strong>{' '}
              sering terdengar rumit penuh istilah teknis. Padahal, kalau diibaratkan sebuah{' '}
              <strong className="text-indigo-600 dark:text-indigo-400">Kota Pintar</strong>,
              semuanya masuk akal banget—mulai dari jalan tol internet, alamat rumah IP, sampai
              satpam anti-hacker.
            </p>

            {/* Quick Everyday Hook */}
            <div className="mt-5 rounded-2xl border border-amber-200/80 bg-amber-50/80 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
              <div className="flex items-start gap-3">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                <p className="text-sm leading-relaxed text-amber-950 dark:text-amber-100">
                  <strong>Tanpa perlu jago coding dulu!</strong> Di web ini kamu bisa langsung
                  mencoba <strong>5 Simulasi Interaktif</strong> untuk melihat sendiri bagaimana
                  komputer, Wi-Fi, keamanan siber, dan server bekerja.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#lab-fundamental"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:-translate-y-0.5 hover:bg-indigo-700"
              >
                Mulai 5 Lab Interaktif
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#kuis-cocok"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Cek Cocok Nggak Masuk TRKJ
              </a>
            </div>
          </div>

          {/* Right Interactive Smart City Metaphor Map */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-6 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                    Analogi Utama TRKJ
                  </span>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Jelajahi Peta &ldquo;Kota Pintar&rdquo; TRKJ
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  <Globe2 className="h-3.5 w-3.5 text-indigo-500" />
                  Klik bagian kota di bawah
                </span>
              </div>

              {/* Interactive SVG / Grid City Diagram */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {SMART_CITY_LAYERS.map((layer) => {
                  const Icon = LAYER_ICONS[layer.id];
                  const isActive = layer.id === activeLayer;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayer(layer.id)}
                      className={`group flex flex-col items-center rounded-2xl border p-3 text-center transition-all ${
                        isActive
                          ? 'border-indigo-500 bg-indigo-50/90 shadow-sm ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/60'
                          : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${layer.colorClass} text-white shadow-xs transition-transform group-hover:scale-105`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="mt-2 text-[11px] font-bold text-slate-400 uppercase">
                        {layer.badge}
                      </span>
                      <span className="mt-0.5 line-clamp-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
                        {layer.cityMetaphor.split('&')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Visual Connection Schematic */}
              <div className="mt-4 rounded-2xl border border-slate-200/80 bg-lab-grid p-4 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${current.colorClass} px-3 py-1 text-xs font-bold text-white`}
                  >
                    {current.badge} • {current.title}
                  </span>
                  <a
                    href={`#lab-${current.id}`}
                    className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    Coba Simulasinya →
                  </a>
                </div>

                <div className="mt-3">
                  <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    Ibarat di Dunia Nyata:
                  </p>
                  <p className="mt-0.5 font-display text-base font-bold text-slate-900 dark:text-white">
                    &ldquo;{current.cityMetaphor}&rdquo;
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {current.plainExplanation}
                  </p>
                </div>

                <div className="mt-3 rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">
                    Contoh Sehari-hari:{' '}
                  </span>
                  {current.realExample}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
