import { useEffect, useState } from "react";

const STEPS = [
  { label: "Reading your resume", after: 0 },
  { label: "Analysing the job description", after: 8 },
  { label: "Matching your skills to the role", after: 20 },
  { label: "Writing your cover letter", after: 35 },
  { label: "Reviewing and polishing", after: 75 },
];

export default function GeneratingState() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const current = STEPS.reduce(
    (acc, step, i) => (seconds >= step.after ? i : acc),
    0,
  );
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-900/5 sm:p-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
          <h2 className="text-base font-semibold text-slate-900">
            Creating your cover letter
          </h2>
        </div>
        <span className="font-mono text-sm tabular-nums text-slate-500">
          {mm}:{ss}
        </span>
      </div>

      <ul className="mt-6 space-y-3">
        {STEPS.map((step, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={step.label} className="flex items-center gap-3 text-sm">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                  done
                    ? "bg-blue-600 text-white"
                    : active
                      ? "bg-blue-100 text-blue-700 ring-2 ring-blue-300"
                      : "bg-slate-100 text-slate-400"
                }`}
              >
                {done ? "✓" : ""}
              </span>
              <span
                className={
                  done
                    ? "text-slate-500"
                    : active
                      ? "font-medium text-slate-900"
                      : "text-slate-400"
                }
              >
                {step.label}
                {active && <span className="animate-pulse">…</span>}
              </span>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 border-t border-slate-100 pt-4 text-sm text-slate-500">
        This can take a couple of minutes. Please keep this tab open.
      </p>
    </div>
  );
}
