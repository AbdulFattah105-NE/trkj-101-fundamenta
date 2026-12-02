import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ChefHat, Cpu, HardDrive, MemoryStick, Settings2 } from 'lucide-react';
import { LabShell } from './LabShell';

interface Lab1HardwareProps {
  completed: boolean;
  onInteract: () => void;
}

type WorkloadKey = 'light' | 'medium' | 'heavy';

const WORKLOADS: Record<
  WorkloadKey,
  { label: string; desc: string; ramNeed: number; cpuLoadBase: number; diskNeed: number }
> = {
  light: {
    label: 'Buka WhatsApp & Browser',
    desc: 'Ibarat goreng 2 telur dadar untuk sarapan.',
    ramNeed: 4,
    cpuLoadBase: 25,
    diskNeed: 20,
  },
  medium: {
    label: 'Main Game + Live Discord',
    desc: 'Ibarat masak prasmanan 10 menu sekaligus sambil terima pesanan.',
    ramNeed: 11,
    cpuLoadBase: 75,
    diskNeed: 60,
  },
  heavy: {
    label: 'Jalankan 5 Server Virtual',
    desc: 'Ibarat dapur katering raksasa melayani ribuan porsi bersamaan.',
    ramNeed: 22,
    cpuLoadBase: 145,
    diskNeed: 90,
  },
};

export function Lab1Hardware({ completed, onInteract }: Lab1HardwareProps) {
  const [workload, setWorkload] = useState<WorkloadKey>('medium');
  const [cores, setCores] = useState<number>(4);
  const [ramGb, setRamGb] = useState<number>(8);
  const [storageType, setStorageType] = useState<'hdd' | 'ssd'>('ssd');

  const task = WORKLOADS[workload];
  const ramRatio = Math.min(100, Math.round((task.ramNeed / ramGb) * 100));
  const isRamOverflow = task.ramNeed > ramGb;
  const cpuPercent = Math.min(100, Math.round((task.cpuLoadBase / cores) * 4));
  const diskDelay = storageType === 'hdd' ? task.diskNeed * 3 : Math.round(task.diskNeed * 0.35);

  const handleChange = (fn: () => void) => {
    fn();
    onInteract();
  };

  let kitchenStatus: { label: string; color: string; reason: string; ok: boolean } = {
    label: 'Lancar Jaya (Ngebut!)',
    color: 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200',
    reason: 'Jumlah koki (CPU Core) dan luas meja racik (RAM) lega! Semua pesanan keluar cepat tanpa antre.',
    ok: true,
  };

  if (isRamOverflow && storageType === 'hdd') {
    kitchenStatus = {
      label: 'Macet Total / Freeze!',
      color: 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200',
      reason: `Meja racik (${ramGb} GB) kekecilan untuk beban ${task.ramNeed} GB! Koki terpaksa bolak-balik ke gudang HDD yang lambat — komputer langsung nge-hang.`,
      ok: false,
    };
  } else if (isRamOverflow || cpuPercent >= 88) {
    kitchenStatus = {
      label: 'Keteteran / Mulai Nge-lag',
      color: 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200',
      reason: isRamOverflow
        ? `Meja RAM (${ramGb} GB) kepenuhan untuk tugas ${task.ramNeed} GB! Sebagian bahan harus dititip sementara di SSD (Swap), bikin aplikasi agak tersendat.`
        : `Koki (${cores} Core) kewalahan memproses pesanan seberat ini sendirian. Coba tambah Core CPU!`,
      ok: false,
    };
  }

  return (
    <LabShell
      id="hardware"
      number="01"
      title="Arsitektur Komputer & Sistem Operasi"
      analogyTitle="Dapur Restoran yang Sibuk"
      analogyText="Komputer itu persis seperti dapur restoran: CPU adalah Koki yang memasak perintah, RAM adalah Meja Racik tempat menaruh bahan yang sedang dipakai sekarang, SSD/HDD adalah Kulkas & Gudang jangka panjang, dan Sistem Operasi (Linux/Windows) adalah Manajer Dapur yang mengatur siapa bekerja di mana."
      accentColor="text-amber-600 dark:text-amber-400"
      badgeBg="bg-gradient-to-br from-amber-500 to-orange-500"
      courses={['Organisasi & Arsitektur Komputer', 'Sistem Operasi (Linux/Windows)', 'Virtualisasi']}
      completed={completed}
    >
      {/* 4 Mini Analogy Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
            <ChefHat className="h-4 w-4 text-amber-500" />
            CPU = Koki Kepala
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            <strong>Core</strong> adalah jumlah kokinya; <strong>GHz</strong> adalah kecepatan
            tangannya memotong &amp; memasak data.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
            <MemoryStick className="h-4 w-4 text-indigo-500" />
            RAM = Meja Racik
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Bahan yang lagi dimasak ditaruh di meja ini. Cepat diambil, tapi langsung dibersihkan
            saat listrik mati.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
            <HardDrive className="h-4 w-4 text-emerald-500" />
            SSD/HDD = Kulkas
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Tempat simpan foto, OS, &amp; file permanen. <strong>SSD NVMe</strong> seperti kulkas
            di samping kompor; <strong>HDD</strong> seperti gudang di luar gedung.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
            <Settings2 className="h-4 w-4 text-sky-500" />
            OS = Manajer Dapur
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Linux/Windows bertugas membagi tugas ke koki &amp; memastikan aplikasi tidak saling
            rebutan meja RAM.
          </p>
        </div>
      </div>

      {/* Interactive Simulator */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-lab-grid p-5 sm:p-6 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 text-amber-500" />
            <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Lab Interaktif: Simulator Dapur Komputer
            </h4>
          </div>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Ubah spesifikasi &amp; lihat kapan komputer mulai nge-lag!
          </span>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-4 lg:col-span-6">
            <div>
              <label className="text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                1. Pilih Beban Pesanan (Aktivitas)
              </label>
              <div className="mt-2 grid gap-2">
                {(Object.keys(WORKLOADS) as WorkloadKey[]).map((key) => {
                  const item = WORKLOADS[key];
                  const active = workload === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleChange(() => setWorkload(key))}
                      className={`rounded-xl border px-3.5 py-2.5 text-left transition ${
                        active
                          ? 'border-amber-500 bg-amber-50/90 ring-2 ring-amber-500/20 dark:border-amber-400 dark:bg-amber-950/50'
                          : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-center justify-between text-sm font-bold text-slate-900 dark:text-white">
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-amber-600 dark:text-amber-400">
                          Butuh ~{item.ramNeed} GB Meja
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
                <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
                  <span>Jumlah Koki (CPU)</span>
                  <span className="font-mono text-amber-600 dark:text-amber-400">{cores} Core</span>
                </div>
                <div className="mt-2.5 flex gap-1.5">
                  {[2, 4, 8, 16].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => handleChange(() => setCores(c))}
                      className={`flex-1 rounded-lg py-1.5 font-mono text-xs font-bold transition ${
                        cores === c
                          ? 'bg-amber-500 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
                <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
                  <span>Luas Meja (RAM)</span>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400">{ramGb} GB</span>
                </div>
                <div className="mt-2.5 flex gap-1.5">
                  {[4, 8, 16, 32].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => handleChange(() => setRamGb(r))}
                      className={`flex-1 rounded-lg py-1.5 font-mono text-xs font-bold transition ${
                        ramGb === r
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {r}G
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
                <span>Jenis Kulkas (Penyimpanan)</span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleChange(() => setStorageType('hdd'))}
                    className={`rounded-lg px-3 py-1 font-mono text-xs font-bold transition ${
                      storageType === 'hdd'
                        ? 'bg-rose-600 text-white'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    HDD Jadul
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChange(() => setStorageType('ssd'))}
                    className={`rounded-lg px-3 py-1 font-mono text-xs font-bold transition ${
                      storageType === 'ssd'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    NVMe SSD
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Live Readout */}
          <div className="flex flex-col justify-between space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-slate-700 dark:bg-slate-900">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>Kesibukan Koki (Beban CPU)</span>
                  <span className="font-mono font-bold">{cpuPercent}%</span>
                </div>
                <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      cpuPercent > 85 ? 'bg-rose-500' : cpuPercent > 60 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${cpuPercent}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>Kepadatan Meja Racik (RAM Terpakai)</span>
                  <span className="font-mono font-bold">
                    {Math.min(task.ramNeed, ramGb)} / {ramGb} GB{' '}
                    {isRamOverflow && `(+${task.ramNeed - ramGb} GB tumpah ke Disk!)`}
                  </span>
                </div>
                <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isRamOverflow ? 'bg-rose-500' : ramRatio > 75 ? 'bg-amber-500' : 'bg-indigo-500'
                    }`}
                    style={{ width: `${ramRatio}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs dark:bg-slate-800/70">
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  Waktu Ambil Bahan dari Kulkas ({storageType.toUpperCase()})
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">
                  ~{diskDelay} ms {storageType === 'hdd' ? '(Lambat)' : '(Kilat)'}
                </span>
              </div>
            </div>

            <div className={`rounded-2xl border p-4 ${kitchenStatus.color}`}>
              <div className="flex items-center gap-2 font-display text-sm font-bold">
                {kitchenStatus.ok ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                )}
                Status Dapur: {kitchenStatus.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed opacity-90">{kitchenStatus.reason}</p>
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
}
