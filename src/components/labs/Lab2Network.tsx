import { useEffect, useState } from 'react';
import { BookOpen, Globe, Laptop, Mail, Navigation, Router, Send, Server, Unplug } from 'lucide-react';
import { LabShell } from './LabShell';

interface Lab2NetworkProps {
  completed: boolean;
  onInteract: () => void;
}

const DESTINATIONS = [
  { domain: 'youtube.com', ip: '142.250.190.46', label: 'Nonton Video YouTube', city: 'Server Singapura' },
  { domain: 'kampus.ac.id', ip: '103.24.56.18', label: 'Portal SIAKAD Kampus', city: 'Server Jakarta' },
  { domain: 'tokoonline.id', ip: '202.150.88.91', label: 'Cek Keranjang Belanja', city: 'Server Surabaya' },
];

export function Lab2Network({ completed, onInteract }: Lab2NetworkProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [cutMainRoad, setCutMainRoad] = useState(false);
  const [step, setStep] = useState<number>(0); // 0 idle, 1 DNS, 2 Switch, 3 Router, 4 Delivered
  const [sending, setSending] = useState(false);

  const dest = DESTINATIONS[selectedIdx];

  useEffect(() => {
    if (!sending) return;
    const timers = [
      setTimeout(() => setStep(1), 150),
      setTimeout(() => setStep(2), 950),
      setTimeout(() => setStep(3), 1800),
      setTimeout(() => {
        setStep(4);
        setSending(false);
      }, 2700),
    ];
    return () => timers.forEach(clearTimeout);
  }, [sending]);

  const startTrace = () => {
    onInteract();
    setStep(0);
    setSending(true);
  };

  const stepMessages = [
    'Klik tombol "Kirim Paket Data!" untuk melihat perjalanan datamu dari laptop sampai ke server.',
    `Langkah 1 (Buku Kontak DNS): Laptop bingung "di mana ${dest.domain}?". Ia tanya DNS dan langsung dapat alamat IP: ${dest.ip}!`,
    'Langkah 2 (Resepsionis Switch): Data dipecah jadi kardus kecil bernomor (Paket 1/3, 2/3, 3/3) dan diantar dari laptop ke pintu gedung (Router).',
    cutMainRoad
      ? 'Langkah 3 (GPS Router Pintar): Jalur Tol Utama PUTUS! Router langsung membelokkan paket lewat Jalan Cadangan agar tetap sampai!'
      : 'Langkah 3 (GPS Router Pintar): Router membaca alamat tujuan dan memilih Jalan Tol Utama tercepat menuju kota tujuan.',
    `Langkah 4 (Sampai Tujuan!): ${dest.city} (${dest.ip}) menerima semua paket lengkap dan langsung membalas halaman ke layarmu!`,
  ];

  return (
    <LabShell
      id="network"
      number="02"
      title="Pengalamatan Jaringan (IP, MAC, DNS, Switch & Router)"
      analogyTitle="Alamat Rumah, NIK KTP, Buku Kontak & Kantor Pos"
      analogyText="Internet bekerja mirip jasa pengiriman paket antar kota: MAC Address adalah NIK KTP perangkat yang permanen; IP Address adalah alamat rumah saat ini (berubah kalau pindah Wi-Fi); DNS adalah buku kontak HP yang menerjemahkan nama website menjadi nomor IP; Switch adalah resepsionis satu gedung; dan Router adalah kantor pos antar kota."
      accentColor="text-indigo-600 dark:text-indigo-400"
      badgeBg="bg-gradient-to-br from-indigo-600 to-cyan-500"
      courses={['Jaringan Komputer Dasar', 'Routing & Switching', 'Administrasi Jaringan']}
      completed={completed}
    >
      {/* Analogy Strip */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
            MAC = NIK KTP
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Kode unik tercetak di kartu jaringan pabrik (misal <code className="text-[11px]">A4:83:E7...</code>). Nggak pernah ganti seumur hidup.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
            IP = Alamat Rumah
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Alamat sementara tempat perangkatmu berada sekarang (misal <code className="text-[11px]">192.168.1.12</code>). Pindah Wi-Fi = ganti alamat!
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
            DNS = Buku Kontak HP
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Manusia susah hafal IP angka. DNS mengubah nama <code className="text-[11px]">google.com</code> menjadi nomor IP tujuan.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Switch vs Router
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            <strong>Switch</strong> mengantar antar kamar satu gedung; <strong>Router</strong> menentukan rute jalan antar kota di internet.
          </p>
        </div>
      </div>

      {/* Interactive Packet Tracer Lab */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-lab-grid p-5 sm:p-6 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Navigation className="h-5 w-5 text-indigo-500" />
            <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Lab Interaktif: Lacak Perjalanan Paket Data
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCutMainRoad((v) => !v);
                onInteract();
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                cutMainRoad
                  ? 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <Unplug className="h-3.5 w-3.5" />
              {cutMainRoad ? 'Jalur Utama: PUTUS' : 'Uji Putus Jalur Utama'}
            </button>

            <button
              type="button"
              onClick={startTrace}
              disabled={sending}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              {sending ? 'Mengirim Paket...' : 'Kirim Paket Data!'}
            </button>
          </div>
        </div>

        {/* Destination pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {DESTINATIONS.map((d, idx) => (
            <button
              key={d.domain}
              type="button"
              onClick={() => {
                setSelectedIdx(idx);
                setStep(0);
                onInteract();
              }}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                selectedIdx === idx
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/70 dark:text-indigo-200'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <span className="font-mono font-bold">{d.domain}</span>
              <span className="ml-1.5 opacity-75">({d.label})</span>
            </button>
          ))}
        </div>

        {/* Visual Network Topology Pipeline */}
        <div className="mt-5 grid items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 lg:grid-cols-11 dark:border-slate-700 dark:bg-slate-900">
          {/* Node 1: Laptop */}
          <div
            className={`rounded-xl border p-3 text-center transition lg:col-span-2 ${
              step >= 1
                ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40'
                : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50'
            }`}
          >
            <Laptop className="mx-auto h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            <p className="mt-1 text-xs font-bold text-slate-900 dark:text-white">Laptop Kamu</p>
            <p className="font-mono text-[10px] text-slate-500">IP: 192.168.1.10</p>
          </div>

          <div className="hidden text-center text-slate-400 lg:col-span-1 lg:block">
            <span className={`font-mono text-xs font-bold ${step >= 1 ? 'text-indigo-500' : ''}`}>
              ───►
            </span>
          </div>

          {/* Node 2: DNS + Switch */}
          <div className="space-y-2 lg:col-span-3">
            <div
              className={`flex items-center gap-2.5 rounded-xl border p-2.5 transition ${
                step === 1
                  ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-400/30 dark:bg-amber-950/40'
                  : step > 1
                    ? 'border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30'
                    : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50'
              }`}
            >
              <BookOpen className="h-5 w-5 shrink-0 text-amber-500" />
              <div className="min-w-0 text-left">
                <p className="text-xs font-bold text-slate-900 dark:text-white">Buku Kontak DNS</p>
                <p className="truncate font-mono text-[10px] text-slate-500">
                  {step >= 1 ? `${dest.domain} → ${dest.ip}` : 'Menunggu pencarian...'}
                </p>
              </div>
            </div>

            <div
              className={`flex items-center gap-2.5 rounded-xl border p-2.5 transition ${
                step === 2
                  ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-400/30 dark:bg-indigo-950/40'
                  : step > 2
                    ? 'border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30'
                    : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50'
              }`}
            >
              <Mail className="h-5 w-5 shrink-0 text-indigo-500" />
              <div className="text-left">
                <p className="text-xs font-bold text-slate-900 dark:text-white">Switch Gedung</p>
                <p className="font-mono text-[10px] text-slate-500">Pecah jadi 3 kardus paket</p>
              </div>
            </div>
          </div>

          <div className="hidden text-center text-slate-400 lg:col-span-1 lg:block">
            <span className={`font-mono text-xs font-bold ${step >= 3 ? 'text-indigo-500' : ''}`}>
              ───►
            </span>
          </div>

          {/* Node 3: Router + Paths */}
          <div
            className={`rounded-xl border p-3 text-center transition lg:col-span-2 ${
              step === 3
                ? 'border-cyan-500 bg-cyan-50 ring-2 ring-cyan-400/30 dark:bg-cyan-950/40'
                : step > 3
                  ? 'border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30'
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50'
            }`}
          >
            <Router className="mx-auto h-6 w-6 text-cyan-600 dark:text-cyan-400" />
            <p className="mt-1 text-xs font-bold text-slate-900 dark:text-white">Router GPS</p>
            <div className="mt-1.5 space-y-1 text-[10px] font-semibold">
              <div
                className={`rounded px-1.5 py-0.5 ${
                  cutMainRoad
                    ? 'bg-rose-100 text-rose-700 line-through dark:bg-rose-950 dark:text-rose-300'
                    : step >= 3
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-slate-200/70 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                }`}
              >
                Jalur Utama {cutMainRoad ? '(Putus)' : '(Aktif)'}
              </div>
              <div
                className={`rounded px-1.5 py-0.5 ${
                  cutMainRoad && step >= 3
                    ? 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-500 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-slate-200/70 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                }`}
              >
                Jalur Cadangan
              </div>
            </div>
          </div>

          {/* Node 4: Server */}
          <div
            className={`rounded-xl border p-3 text-center transition lg:col-span-2 ${
              step === 4
                ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400/30 dark:bg-emerald-950/40'
                : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50'
            }`}
          >
            <Server className="mx-auto h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            <p className="mt-1 text-xs font-bold text-slate-900 dark:text-white">{dest.city}</p>
            <p className="font-mono text-[10px] text-slate-500">{dest.ip}</p>
          </div>
        </div>

        {/* Step Narrator + Packet Label */}
        <div className="mt-4 grid gap-3 lg:grid-cols-12">
          <div className="flex items-start gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 text-sm text-indigo-950 lg:col-span-8 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-100">
            <Globe className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
            <div>
              <p className="text-xs font-bold tracking-wide text-indigo-600 uppercase dark:text-indigo-400">
                Narasi Perjalanan Paket:
              </p>
              <p className="mt-0.5 text-sm leading-relaxed font-medium">{stepMessages[step]}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-900 p-3.5 font-mono text-[11px] text-slate-200 lg:col-span-4">
            <p className="text-[10px] font-bold text-cyan-400 uppercase">Label Kardus Paket Data:</p>
            <div className="mt-1.5 space-y-0.5">
              <p>Pengirim: 192.168.1.10</p>
              <p>Tujuan : {dest.ip}</p>
              <p>Isi : Kardus 1/3 ({dest.domain})</p>
              <p>Rute : {cutMainRoad ? 'Jalur Cadangan (Auto)' : 'Jalur Tol Utama'}</p>
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
}
