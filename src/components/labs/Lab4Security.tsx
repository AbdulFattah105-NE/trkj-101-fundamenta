import { useState } from 'react';
import { Eye, Lock, Shield, ShieldAlert, ShieldCheck, Unlock, Users } from 'lucide-react';
import { LabShell } from './LabShell';

interface Lab4SecurityProps {
  completed: boolean;
  onInteract: () => void;
}

function fakeEncrypt(text: string): string {
  if (!text) return '';
  const alphabet = 'x9#kL!2pQ7$mZ4vR8@wN5bT';
  return Array.from(text)
    .map((ch, idx) => {
      const code = ch.charCodeAt(0) + idx * 7 + 13;
      return alphabet[code % alphabet.length] + ((code % 9) + 1);
    })
    .join('');
}

export function Lab4Security({ completed, onInteract }: Lab4SecurityProps) {
  const [secretInput, setSecretInput] = useState('kopisusu2026');
  const [useHttps, setUseHttps] = useState(false);

  const [blockPort22, setBlockPort22] = useState(false);
  const [enableRateLimit, setEnableRateLimit] = useState(false);
  const [allowPort443, setAllowPort443] = useState(true);

  const encryptedText = fakeEncrypt(secretInput);

  const trafficLog = [
    {
      actor: 'Pengunjung Normal (Buka Web Port 443)',
      allowed: allowPort443,
      reason: allowPort443 ? 'Diizinkan masuk lewat pintu resmi 443!' : 'Terblokir! Pengunjung asli gagal buka web.',
      isThreat: false,
    },
    {
      actor: 'Hacker Coba Bobol Pintu Teknisi (Port 22 SSH)',
      allowed: !blockPort22,
      reason: blockPort22
        ? 'Dicegat Satpam Firewall! Pintu 22 dikunci dari luar.'
        : 'BAHAYA! Pintu teknisi terbuka lebar untuk orang asing!',
      isThreat: true,
    },
    {
      actor: '10.000 Bot Banjir Trafik (Serangan DDoS)',
      allowed: !enableRateLimit,
      reason: enableRateLimit
        ? 'Dibatasi & Diblokir oleh Rate Limiter! Server tetap sehat.'
        : 'BAHAYA! Ribuan antrean palsu bikin toko/server tumbang!',
      isThreat: true,
    },
  ];

  return (
    <LabShell
      id="security"
      number="04"
      title="Keamanan Siber (Enkripsi HTTPS, Firewall & Anti-DDoS)"
      analogyTitle="Brankas Surat Rahasia & Satpam Gerbang Komplek"
      analogyText="Mengirim data di internet tanpa HTTPS itu seperti mengirim kartu pos terbuka—tukang pos atau orang di sebelahmu di Wi-Fi kafe bisa langsung membacanya! HTTPS memasukkan surat itu ke brankas ber-kode. Sementara Firewall adalah satpam komplek yang memeriksa tamu di pintu mana yang boleh masuk."
      accentColor="text-rose-600 dark:text-rose-400"
      badgeBg="bg-gradient-to-br from-rose-500 to-pink-600"
      courses={['Keamanan Jaringan', 'Kriptografi Dasar', 'Pertahanan Siber & Forensik']}
      completed={completed}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Panel A: Cafe Wi-Fi HTTP vs HTTPS */}
        <div className="rounded-2xl border border-slate-200 bg-lab-grid p-5 lg:col-span-6 dark:border-slate-800">
          <h4 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
            <Eye className="h-5 w-5 text-rose-500" />
            Lab A: Mengintip Wi-Fi Kafe (HTTP vs HTTPS)
          </h4>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Ketik password pura-pura lalu nyalakan gembok HTTPS untuk melihat bedanya di layar
            penyadap!
          </p>

          <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                Password yang Kamu Ketik saat Login:
              </label>
              <input
                type="text"
                value={secretInput}
                maxLength={24}
                onChange={(e) => {
                  setSecretInput(e.target.value);
                  onInteract();
                }}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                placeholder="Ketik teks rahasia..."
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setUseHttps(false);
                  onInteract();
                }}
                className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition ${
                  !useHttps
                    ? 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                    : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Unlock className="h-3.5 w-3.5" />
                HTTP (Tanpa Gembok)
              </button>
              <button
                type="button"
                onClick={() => {
                  setUseHttps(true);
                  onInteract();
                }}
                className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition ${
                  useHttps
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Lock className="h-3.5 w-3.5" />
                HTTPS (Terenkripsi)
              </button>
            </div>
          </div>

          {/* Hacker Monitor */}
          <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-200">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-bold text-rose-400">
                💻 LAYAR PENYADAP DI WI-FI KAFE:
              </span>
              <span
                className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                  useHttps ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                }`}
              >
                {useHttps ? 'AMAN (TIDAK TERBACA)' : 'BOCOR POLOS!'}
              </span>
            </div>
            <div className="mt-2.5 rounded-lg bg-slate-900 p-3 break-all">
              {useHttps ? (
                <span className="text-emerald-400">
                  {encryptedText || '(kosong)'}
                </span>
              ) : (
                <span className="text-rose-400">
                  password=&quot;{secretInput || '(kosong)'}&quot;
                </span>
              )}
            </div>
            <p className="mt-2 font-sans text-[11px] text-slate-400">
              {useHttps
                ? 'Brankas HTTPS mengacak data di perjalanan. Cuma server tujuan yang punya kunci pembukanya!'
                : 'Tanpa HTTPS, siapa saja di jaringan Wi-Fi yang sama bisa melihat kata sandimu secara utuh.'}
            </p>
          </div>
        </div>

        {/* Panel B: Satpam Firewall */}
        <div className="rounded-2xl border border-slate-200 bg-lab-grid p-5 lg:col-span-6 dark:border-slate-800">
          <h4 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
            <Shield className="h-5 w-5 text-rose-500" />
            Lab B: Jadi Satpam Gerbang (Atur Firewall!)
          </h4>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Nyalakan aturan Satpam di bawah supaya pengunjung asli aman dan hacker terpental!
          </p>

          <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
              <span>1. Izinkan Pintu Web Resmi (Port 443 HTTPS)</span>
              <input
                type="checkbox"
                checked={allowPort443}
                onChange={(e) => {
                  setAllowPort443(e.target.checked);
                  onInteract();
                }}
                className="h-4 w-4 accent-emerald-600"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
              <span>2. Kunci Pintu Teknisi (Port 22 SSH) dari Luar</span>
              <input
                type="checkbox"
                checked={blockPort22}
                onChange={(e) => {
                  setBlockPort22(e.target.checked);
                  onInteract();
                }}
                className="h-4 w-4 accent-indigo-600"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
              <span>3. Aktifkan Pembatas Antrean Bot (Anti-DDoS)</span>
              <input
                type="checkbox"
                checked={enableRateLimit}
                onChange={(e) => {
                  setEnableRateLimit(e.target.checked);
                  onInteract();
                }}
                className="h-4 w-4 accent-indigo-600"
              />
            </label>
          </div>

          <div className="mt-4 space-y-2">
            {trafficLog.map((item) => {
              const isSafeOutcome = item.isThreat ? !item.allowed : item.allowed;
              return (
                <div
                  key={item.actor}
                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs ${
                    isSafeOutcome
                      ? 'border-emerald-200 bg-emerald-50/90 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-rose-200 bg-rose-50/90 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200'
                  }`}
                >
                  {isSafeOutcome ? (
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                  )}
                  <div>
                    <p className="font-bold">{item.actor}</p>
                    <p className="mt-0.5 opacity-90">{item.reason}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <Users className="h-4 w-4 shrink-0 text-amber-500" />
            <span>
              Ingat juga <strong>Phishing</strong>: penjahat tidak menjebol tembok, tapi menyamar
              jadi bank lewat WA/email agar kamu menyerahkan kunci sendiri!
            </span>
          </div>
        </div>
      </div>
    </LabShell>
  );
}
