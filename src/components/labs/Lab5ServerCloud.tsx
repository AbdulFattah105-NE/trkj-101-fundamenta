import { useState } from 'react';
import { Cloud, Container, Flame, Server, Terminal as TerminalIcon } from 'lucide-react';
import { LabShell } from './LabShell';

interface Lab5ServerCloudProps {
  completed: boolean;
  onInteract: () => void;
}

interface CommandEntry {
  cmd: string;
  output: string[];
  humanMeaning: string;
}

const PRESET_COMMANDS: Record<string, { output: string[]; humanMeaning: string }> = {
  whoami: {
    output: ['calon-mahasiswa-trkj'],
    humanMeaning: 'Artinya kamu sedang bertanya: "Aku login sebagai siapa di komputer server ini?"',
  },
  'ip addr': {
    output: [
      '1: eth0: <UP,LOWER_UP>',
      '    inet 10.20.30.15/24 brd 10.20.30.255',
      '    ether 02:42:ac:11:00:02',
    ],
    humanMeaning:
      'Menampilkan Alamat Rumah (IP: 10.20.30.15) dan NIK KTP (MAC: 02:42:ac...) milik server ini.',
  },
  'ping google.com': {
    output: [
      'PING google.com (142.250.190.46): 56 data bytes',
      '64 bytes from 142.250.190.46: time=14.2 ms',
      '64 bytes from 142.250.190.46: time=13.8 ms',
      '--- 0% packet loss ---',
    ],
    humanMeaning:
      'Artinya: "Halo Google, masih hidup nggak?" dan Google menyaut balik cuma dalam 14 milidetik!',
  },
  'docker ps': {
    output: [
      'CONTAINER ID   IMAGE          STATUS        PORTS',
      'a91c2f01e      web-kampus     Up 14 days    0.0.0.0:443->443/tcp',
      'b44e8a92d      database-sql   Up 14 days    5432/tcp',
    ],
    humanMeaning:
      'Melihat daftar "Kontainer Kargo" aplikasi (Web Kampus & Database) yang sedang aktif menyala rapi.',
  },
};

type TrafficLevel = 'normal' | 'busy' | 'flashsale';

export function Lab5ServerCloud({ completed, onInteract }: Lab5ServerCloudProps) {
  const [history, setHistory] = useState<CommandEntry[]>([
    {
      cmd: 'whoami',
      ...PRESET_COMMANDS.whoami,
    },
  ]);
  const [customCmd, setCustomCmd] = useState('');
  const [traffic, setTraffic] = useState<TrafficLevel>('normal');

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    onInteract();

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const found = PRESET_COMMANDS[cmd];
    if (found) {
      setHistory((prev) => [...prev.slice(-3), { cmd, ...found }]);
    } else {
      setHistory((prev) => [
        ...prev.slice(-3),
        {
          cmd,
          output: [`bash: ${cmd}: perintah demo belum terdaftar. Coba klik tombol di atas!`],
          humanMeaning:
            'Di terminal Linux sungguhan, perintah harus persis. Coba klik whoami, ip addr, ping google.com, atau docker ps!',
        },
      ]);
    }
  };

  const activeServers = traffic === 'normal' ? 1 : traffic === 'busy' ? 2 : 4;

  return (
    <LabShell
      id="cloud"
      number="05"
      title="Server, Terminal Linux CLI, Kontainer & Cloud"
      analogyTitle="Kokpit Pilot, Kontainer Kargo & Listrik PLN"
      analogyText="Server adalah komputer dapur pusat yang menyala 24/7 melayani jutaan pengguna. Terminal Linux (CLI) ibarat kokpit pilot dengan tombol teks cepat tanpa ribet klik mouse. Docker membungkus aplikasi seperti kontainer pelabuhan agar jalan di mana saja. Dan Cloud Computing seperti listrik PLN—tinggal tambah daya saat ramai!"
      accentColor="text-emerald-600 dark:text-emerald-400"
      badgeBg="bg-gradient-to-br from-emerald-500 to-teal-600"
      courses={['Administrasi Sistem Linux', 'Komputasi Awan (Cloud)', 'DevOps & Kontainerisasi']}
      completed={completed}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Lab: Friendly Linux Terminal */}
        <div className="rounded-2xl border border-slate-200 bg-lab-grid p-5 lg:col-span-6 dark:border-slate-800">
          <h4 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
            <TerminalIcon className="h-5 w-5 text-emerald-500" />
            Lab A: Terminal Linux Ramah Awam (Jangan Takut Layar Hitam!)
          </h4>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Klik salah satu tombol perintah di bawah untuk melihat hasilnya + arti bahasa manusianya!
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {Object.keys(PRESET_COMMANDS).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => runCommand(c)}
                className="rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 font-mono text-xs font-bold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
              >
                $ {c}
              </button>
            ))}
            <button
              type="button"
              onClick={() => runCommand('clear')}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              clear
            </button>
          </div>

          <div className="mt-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100">
            <div className="flex items-center gap-1.5 border-b border-slate-800 bg-slate-900 px-3.5 py-2 text-[11px] font-medium text-slate-400">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="ml-2 font-mono">ubuntu-server-kampus — bash</span>
            </div>

            <div className="max-h-60 space-y-3 overflow-y-auto p-3.5 font-mono text-xs">
              {history.length === 0 && (
                <p className="text-slate-500">Terminal bersih. Klik tombol perintah di atas...</p>
              )}
              {history.map((entry, i) => (
                <div key={`${entry.cmd}-${i}`} className="space-y-1.5">
                  <div className="text-emerald-400">
                    <span className="text-slate-400">trkj@server:~$</span> {entry.cmd}
                  </div>
                  <div className="pl-2 text-slate-200">
                    {entry.output.map((line, j) => (
                      <div key={j}>{line}</div>
                    ))}
                  </div>
                  <div className="rounded-lg bg-emerald-950/60 px-2.5 py-1.5 font-sans text-[11px] text-emerald-200">
                    💡 <strong>Arti Awam:</strong> {entry.humanMeaning}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(customCmd);
                setCustomCmd('');
              }}
              className="flex border-t border-slate-800 bg-slate-900/70 px-3 py-2 font-mono text-xs"
            >
              <span className="mr-2 text-emerald-400">$</span>
              <input
                type="text"
                value={customCmd}
                onChange={(e) => setCustomCmd(e.target.value)}
                placeholder="Ketik perintah (mis: ping google.com) + Enter"
                className="w-full bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
              />
            </form>
          </div>
        </div>

        {/* Right Lab: Cloud Auto-Scaling */}
        <div className="rounded-2xl border border-slate-200 bg-lab-grid p-5 lg:col-span-6 dark:border-slate-800">
          <h4 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
            <Cloud className="h-5 w-5 text-teal-500" />
            Lab B: Listrik PLN di Dunia Server (Cloud Auto-Scaling)
          </h4>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Ubah jumlah pengunjung toko online &amp; lihat perbedaan Server Lama vs Cloud Modern!
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {(
              [
                { id: 'normal', label: 'Hari Biasa', users: '100 Pengunjung' },
                { id: 'busy', label: 'Jam Sibuk', users: '2.000 Pengunjung' },
                { id: 'flashsale', label: 'Flash Sale!', users: '50.000 Pengunjung' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTraffic(item.id);
                  onInteract();
                }}
                className={`rounded-xl border p-2.5 text-center transition ${
                  traffic === item.id
                    ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/20 dark:border-emerald-400 dark:bg-emerald-950/60'
                    : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
                }`}
              >
                <p className="text-xs font-bold text-slate-900 dark:text-white">{item.label}</p>
                <p className="mt-0.5 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                  {item.users}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {/* Old single server */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Server Tunggal (Genset Sendiri)
                </span>
                {traffic === 'flashsale' && <Flame className="h-4 w-4 text-rose-500" />}
              </div>
              <div className="mt-3 flex items-center gap-2">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                    traffic === 'flashsale'
                      ? 'border-rose-400 bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400'
                      : traffic === 'busy'
                        ? 'border-amber-400 bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400'
                        : 'border-emerald-300 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400'
                  }`}
                >
                  <Server className="h-6 w-6" />
                </div>
                <div className="text-xs">
                  <p className="font-bold text-slate-900 dark:text-white">
                    {traffic === 'flashsale'
                      ? 'DOWN / ERROR 503!'
                      : traffic === 'busy'
                        ? 'Loading Lama (80% Penuh)'
                        : 'Normal (20% Terpakai)'}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {traffic === 'flashsale'
                      ? 'Kewalahan! Beli mesin baru butuh waktu berminggu-minggu.'
                      : 'Kapasitas tetap, boros listrik kalau sepi.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Cloud auto-scale */}
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/50 p-4 dark:border-emerald-800 dark:bg-emerald-950/25">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  Cloud + Docker (Listrik PLN)
                </span>
                <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                  {activeServers} Node Aktif
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {Array.from({ length: 4 }).map((_, idx) => {
                  const active = idx < activeServers;
                  return (
                    <div
                      key={idx}
                      className={`flex h-12 w-12 flex-col items-center justify-center rounded-xl border transition-all duration-300 ${
                        active
                          ? 'scale-100 border-emerald-500 bg-white text-emerald-600 shadow-xs dark:bg-slate-900 dark:text-emerald-400'
                          : 'scale-95 border-dashed border-slate-300 bg-slate-100/50 text-slate-400 opacity-50 dark:border-slate-700 dark:bg-slate-800/40'
                      }`}
                    >
                      <Container className="h-4 w-4" />
                      <span className="mt-0.5 font-mono text-[9px] font-bold">#{idx + 1}</span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-emerald-950 dark:text-emerald-200">
                {traffic === 'flashsale'
                  ? 'Otomatis menggandakan diri jadi 4 Kontainer dalam hitungan detik! Pengunjung tetap lancar belanja.'
                  : traffic === 'busy'
                    ? 'Otomatis menambah 1 server cadangan saat ramai.'
                    : 'Hanya menyalakan 1 server hemat biaya saat pengunjung sepi.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
}
