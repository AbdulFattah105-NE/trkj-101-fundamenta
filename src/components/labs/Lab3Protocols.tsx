import { useState } from 'react';
import { Activity, Car, CheckCircle2, FileCheck2, Gamepad2, PhoneCall, RotateCcw, Send, WifiOff } from 'lucide-react';
import { LabShell } from './LabShell';

interface Lab3ProtocolsProps {
  completed: boolean;
  onInteract: () => void;
}

interface PacketResult {
  id: number;
  status: 'ok' | 'retransmitted' | 'skipped';
}

export function Lab3Protocols({ completed, onInteract }: Lab3ProtocolsProps) {
  const [protocol, setProtocol] = useState<'tcp' | 'udp'>('tcp');
  const [packetLoss, setPacketLoss] = useState<boolean>(true);
  const [results, setResults] = useState<PacketResult[]>([]);

  const [bandwidth, setBandwidth] = useState<number>(50); // Mbps
  const [pingMs, setPingMs] = useState<number>(25); // ms

  const runDelivery = () => {
    onInteract();
    const list: PacketResult[] = [1, 2, 3, 4, 5, 6].map((id) => {
      if (packetLoss && (id === 3 || id === 5)) {
        return {
          id,
          status: protocol === 'tcp' ? 'retransmitted' : 'skipped',
        };
      }
      return { id, status: 'ok' };
    });
    setResults(list);
  };

  const downloadStatus =
    bandwidth >= 30
      ? 'Ngebut! Film 1GB selesai dalam beberapa menit.'
      : bandwidth >= 12
        ? 'Lumayan lancar untuk streaming HD.'
        : 'Jalan tol sempit! Download file besar terasa lama.';

  const gamingStatus =
    pingMs <= 35
      ? 'Super Responsif! Tembakan di game langsung kena.'
      : pingMs <= 90
        ? 'Masih aman, sedikit delay tipis.'
        : 'Nge-lag / patah-patah! Musuh sudah pindah duluan sebelum datamu sampai.';

  return (
    <LabShell
      id="protocols"
      number="03"
      title="Protokol Data (TCP vs UDP) & Bandwidth vs Ping"
      analogyTitle="Kurir Ber-Resi vs Siaran Langsung + Lebar Jalan Tol"
      analogyText="Tidak semua data diantar dengan cara yang sama: TCP itu seperti mengirim dokumen kontrak penting—kalau satu lembar hilang, kurir wajib balik mengambilnya sampai lengkap 100%. UDP itu seperti teleponan/main game—kalau 1 detik agak putus, langsung lanjut terus supaya percakapan tidak telat!"
      accentColor="text-sky-600 dark:text-sky-400"
      badgeBg="bg-gradient-to-br from-sky-500 to-blue-600"
      courses={['Komunikasi Data & Protokol', 'Rekayasa Trafik Jaringan', 'Pemrograman Jaringan']}
      completed={completed}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Lab: TCP vs UDP */}
        <div className="rounded-2xl border border-slate-200 bg-lab-grid p-5 lg:col-span-6 dark:border-slate-800">
          <div className="flex items-center justify-between gap-2">
            <h4 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
              <FileCheck2 className="h-5 w-5 text-sky-500" />
              Uji Kurir: TCP vs UDP
            </h4>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setProtocol('tcp');
                setResults([]);
                onInteract();
              }}
              className={`rounded-xl border p-3 text-left transition ${
                protocol === 'tcp'
                  ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-500/20 dark:border-sky-400 dark:bg-sky-950/60'
                  : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                <FileCheck2 className="h-4 w-4 text-sky-500" />
                TCP (Pakai Resi)
              </div>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Download tugas, M-Banking, WhatsApp Chat.
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setProtocol('udp');
                setResults([]);
                onInteract();
              }}
              className={`rounded-xl border p-3 text-left transition ${
                protocol === 'udp'
                  ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/60'
                  : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                <PhoneCall className="h-4 w-4 text-indigo-500" />
                UDP (Siaran Live)
              </div>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Video Call, Live TikTok, Game Online.
              </p>
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setPacketLoss((v) => !v);
                setResults([]);
                onInteract();
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                packetLoss
                  ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <WifiOff className="h-3.5 w-3.5" />
              {packetLoss ? 'Sinyal: Gangguan (2 Paket Jatuh)' : 'Sinyal: Mulus 100%'}
            </button>

            <button
              type="button"
              onClick={runDelivery}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-sky-700"
            >
              <Send className="h-3.5 w-3.5" />
              Kirim 6 Paket
            </button>
          </div>

          {/* Packet Track */}
          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
            {results.length === 0 ? (
              <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                Klik &ldquo;Kirim 6 Paket&rdquo; untuk melihat cara {protocol.toUpperCase()} menangani
                gangguan di jalan!
              </p>
            ) : (
              <div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {results.map((r) => (
                    <div
                      key={r.id}
                      className={`rounded-xl border p-2 text-center text-[11px] font-bold ${
                        r.status === 'ok'
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : r.status === 'retransmitted'
                            ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                            : 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
                      }`}
                    >
                      <div>#{r.id}</div>
                      <div className="mt-0.5 flex items-center justify-center gap-0.5 text-[10px]">
                        {r.status === 'ok' && (
                          <>
                            <CheckCircle2 className="h-3 w-3" /> Utuh
                          </>
                        )}
                        {r.status === 'retransmitted' && (
                          <>
                            <RotateCcw className="h-3 w-3" /> Ulang
                          </>
                        )}
                        {r.status === 'skipped' && <>Lewati</>}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {protocol === 'tcp' ? (
                    packetLoss ? (
                      <>
                        <strong>Hasil TCP:</strong> Paket #3 dan #5 sempat hilang, tapi kurir{' '}
                        <strong>kirim ulang</strong> sampai lengkap 100%! File tugasmu tidak rusak,
                        walau waktu tunggu sedikit lebih lama.
                      </>
                    ) : (
                      <>
                        <strong>Hasil TCP:</strong> Semua 6 paket tiba berurutan dan diverifikasi utuh.
                      </>
                    )
                  ) : packetLoss ? (
                    <>
                      <strong>Hasil UDP:</strong> Paket #3 dan #5 hilang, kurir{' '}
                      <strong>tidak mundur ke belakang</strong>. Video call/game tetap jalan lancar
                      real-time (cuma berkedip 0.1 detik)!
                    </>
                  ) : (
                    <>
                      <strong>Hasil UDP:</strong> Seluruh paket meluncur super cepat tanpa antre resi.
                    </>
                  )}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Lab: Bandwidth vs Latency */}
        <div className="rounded-2xl border border-slate-200 bg-lab-grid p-5 lg:col-span-6 dark:border-slate-800">
          <h4 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
            <Activity className="h-5 w-5 text-blue-500" />
            Lab Jalan Tol: Bandwidth vs Ping (Latency)
          </h4>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Orang awam sering ketukar dua hal ini! Coba geser kedua slider di bawah.
          </p>

          <div className="mt-4 space-y-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
                <span className="flex items-center gap-1.5">
                  <Car className="h-4 w-4 text-blue-500" />
                  Lebar Jalan Tol (Bandwidth)
                </span>
                <span className="font-mono text-blue-600 dark:text-blue-400">{bandwidth} Mbps</span>
              </div>
              <input
                type="range"
                min={5}
                max={100}
                value={bandwidth}
                onChange={(e) => {
                  setBandwidth(Number(e.target.value));
                  onInteract();
                }}
                className="mt-2 w-full accent-blue-600"
              />
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Makin besar Mbps = makin banyak mobil (data) lewat bersamaan.
              </p>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
                <span className="flex items-center gap-1.5">
                  <Gamepad2 className="h-4 w-4 text-emerald-500" />
                  Waktu Tempuh (Ping / Latency)
                </span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400">{pingMs} ms</span>
              </div>
              <input
                type="range"
                min={5}
                max={200}
                value={pingMs}
                onChange={(e) => {
                  setPingMs(Number(e.target.value));
                  onInteract();
                }}
                className="mt-2 w-full accent-emerald-600"
              />
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Makin KECIL ms = makin cepat pesan bolak-balik sampai tujuan.
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-xs font-bold text-blue-600 dark:text-blue-400">
                Efek ke Download / Streaming
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {downloadStatus}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                Efek ke Main Game Online
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {gamingStatus}
              </p>
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
}
