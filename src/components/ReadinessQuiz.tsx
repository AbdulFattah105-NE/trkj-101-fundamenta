import { useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import { QUIZ_PROFILES, QUIZ_QUESTIONS } from '../data/trkjData';

type Trait = 'network' | 'security' | 'cloud' | 'curious';

export function ReadinessQuiz() {
  const [answers, setAnswers] = useState<Record<number, Trait>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === QUIZ_QUESTIONS.length;

  const calculateWinner = (): Trait => {
    const tally: Record<Trait, number> = { network: 0, security: 0, cloud: 0, curious: 0 };
    Object.values(answers).forEach((t) => {
      tally[t] += 1;
    });
    const sorted = (Object.entries(tally) as [Trait, number][]).sort((a, b) => b[1] - a[1]);
    return sorted[0][0];
  };

  const resultProfile = submitted ? QUIZ_PROFILES[calculateWinner()] : null;

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section
      id="kuis-cocok"
      className="border-b border-slate-200/80 bg-gradient-to-b from-slate-50 to-indigo-50/40 py-16 sm:py-20 dark:border-slate-800/80 dark:from-slate-950 dark:to-indigo-950/20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            <HelpCircle className="h-3.5 w-3.5" />
            Tanpa Rumus, Cuma Situasi Sehari-hari
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Cek Cocoklogi: Gaya Belajar Kamu Cocoknya di Peran TRKJ Mana?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-300">
            Jawab 5 pertanyaan santai ini untuk melihat kecenderungan minatmu di jurusan TRKJ plus
            bekal persiapan ringan sebelum kuliah!
          </p>
        </div>

        {!resultProfile ? (
          <div className="mt-10 space-y-5">
            {QUIZ_QUESTIONS.map((q, qIdx) => (
              <div
                key={q.id}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-bold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                  Pertanyaan {qIdx + 1} dari {QUIZ_QUESTIONS.length}
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                  {q.question}
                </h3>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt.trait;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.trait }))}
                        className={`rounded-2xl border p-3.5 text-left text-sm leading-relaxed transition ${
                          selected
                            ? 'border-indigo-600 bg-indigo-50/90 font-semibold text-indigo-950 ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-100'
                            : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                Terjawab: <strong className="text-indigo-600 dark:text-indigo-400">{answeredCount}</strong>{' '}
                / {QUIZ_QUESTIONS.length} pertanyaan
              </p>
              <button
                type="button"
                disabled={!allAnswered}
                onClick={() => setSubmitted(true)}
                className="w-full rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              >
                {allAnswered ? 'Lihat Hasil Profil TRKJ-ku!' : 'Jawab Semua 5 Pertanyaan Dulu'}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 overflow-hidden rounded-3xl border border-indigo-200 bg-white shadow-xl dark:border-indigo-900 dark:bg-slate-900">
            <div className="bg-gradient-to-r from-indigo-600 to-cyan-600 p-6 text-white sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase opacity-90">
                <Award className="h-4 w-4" />
                {resultProfile.subtitle}
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                {resultProfile.title}
              </h3>
            </div>

            <div className="space-y-5 p-6 sm:p-8">
              <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
                {resultProfile.description}
              </p>

              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
                <p className="text-xs font-bold text-amber-800 uppercase dark:text-amber-300">
                  Analogi Karaktermu:
                </p>
                <p className="mt-1 text-sm font-medium text-amber-950 dark:text-amber-100">
                  {resultProfile.analogy}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-slate-900 uppercase dark:text-white">
                  Bekal Ringan Sebelum Masuk Kuliah TRKJ:
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {resultProfile.starterTips.map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  💡 {resultProfile.recommendedLab}
                </span>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Ulangi Kuis
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
