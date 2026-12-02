import { CheckCircle2, GraduationCap, Lightbulb } from 'lucide-react';
import type { ReactNode } from 'react';
import type { LabId } from '../../data/trkjData';

interface LabShellProps {
  id: LabId;
  number: string;
  title: string;
  analogyTitle: string;
  analogyText: string;
  accentColor: string;
  badgeBg: string;
  courses: string[];
  completed: boolean;
  children: ReactNode;
}

export function LabShell({
  id,
  number,
  title,
  analogyTitle,
  analogyText,
  accentColor,
  badgeBg,
  courses,
  completed,
  children,
}: LabShellProps) {
  return (
    <article
      id={`lab-${id}`}
      className="scroll-mt-20 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/40 transition-all dark:border-slate-800 dark:bg-slate-900 dark:shadow-none"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-5 sm:px-8 dark:border-slate-800">
        <div className="flex items-center gap-3.5">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-bold text-white shadow-sm ${badgeBg}`}
          >
            {number}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold tracking-wider uppercase ${accentColor}`}>
                Pilar Fundamental {number}
              </span>
              {completed && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Sudah Dicoba
                </span>
              )}
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              {title}
            </h3>
          </div>
        </div>
      </div>

      {/* Analogy Banner */}
      <div className="border-b border-slate-100 bg-amber-50/70 px-6 py-4 sm:px-8 dark:border-slate-800 dark:bg-amber-950/20">
        <div className="flex items-start gap-3">
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <p className="text-xs font-bold tracking-wide text-amber-800 uppercase dark:text-amber-300">
              Analogi Dunia Nyata: {analogyTitle}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-amber-950 dark:text-amber-100">
              {analogyText}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 sm:p-8">{children}</div>

      {/* Kuliah TRKJ Footer */}
      <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 bg-slate-50/80 px-6 py-3.5 text-xs sm:px-8 dark:border-slate-800 dark:bg-slate-950/60">
        <span className="inline-flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200">
          <GraduationCap className="h-4 w-4 text-indigo-500" />
          Di Kuliah TRKJ Dipelajari di:
        </span>
        {courses.map((course) => (
          <span
            key={course}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            {course}
          </span>
        ))}
      </div>
    </article>
  );
}
