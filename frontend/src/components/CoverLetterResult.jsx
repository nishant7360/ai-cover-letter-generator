import { useState } from "react";

function scoreStyle(score) {
  if (score >= 8) return { text: "text-emerald-700", bar: "bg-emerald-500" };
  if (score >= 6) return { text: "text-amber-700", bar: "bg-amber-500" };
  return { text: "text-red-700", bar: "bg-red-500" };
}

export default function CoverLetterResult({ data }) {
  const [copied, setCopied] = useState(false);
  const {
    cover_letter,
    review_score,
    review_status,
    retry_count,
    match_summary,
  } = data;

  const approved = review_status === "APPROVED";
  const style = scoreStyle(review_score);
  const showSummary =
    match_summary && !/Required skills: 0\/0/.test(match_summary);

  async function copy() {
    try {
      await navigator.clipboard.writeText(cover_letter);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  function download() {
    const url = URL.createObjectURL(
      new Blob([cover_letter], { type: "text/plain" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "cover-letter.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-900/5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
                approved
                  ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                  : "bg-amber-50 text-amber-700 ring-amber-200"
              }`}
            >
              {approved ? "Approved" : review_status}
            </span>
            {retry_count > 0 && (
              <span className="text-xs text-slate-500">
                Rewritten {retry_count}×
              </span>
            )}
          </div>
          <p className="text-sm text-slate-500">
            Review score{" "}
            <span className={`text-lg font-semibold ${style.text}`}>
              {review_score}
            </span>
            /10
          </p>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full ${style.bar}`}
            style={{ width: `${Math.min(review_score * 10, 100)}%` }}
          />
        </div>

        {showSummary && (
          <p className="mt-4 border-t border-slate-100 pt-3 text-sm text-slate-600">
            <span className="font-medium text-slate-800">Skill match: </span>
            {match_summary}
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-blue-100 bg-white shadow-sm shadow-blue-900/5">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
          <h2 className="text-sm font-semibold text-slate-800">
            Your cover letter
          </h2>
          <div className="flex gap-2">
            <button
              onClick={copy}
              className="rounded-lg border border-blue-200 px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-50"
            >
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              onClick={download}
              className="rounded-lg border border-blue-200 px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-50"
            >
              Download
            </button>
          </div>
        </div>
        <article className="whitespace-pre-wrap p-6 font-serif text-[1.02rem] leading-relaxed text-slate-800 sm:p-8">
          {cover_letter}
        </article>
      </div>
    </div>
  );
}
