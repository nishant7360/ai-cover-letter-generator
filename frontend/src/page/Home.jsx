import { useState } from "react";
import Header from "../components/Header";
import ResumeUpload from "../components/ResumeUpload";
import CoverLetterResult from "../components/CoverLetterResult";
import useCoverLetterGen from "../hooks/useCoverLetterGen";
import GeneratingState from "../components/GeneratingState";

export default function Home() {
  const [file, setFile] = useState(null);
  const [jdText, setJdText] = useState("");
  const { isLoading, coverLetter, error, generateCoverLetter } =
    useCoverLetterGen();

  const canSubmit = file && jdText.trim().length > 0 && !isLoading;

  function handleSubmit(e) {
    e.preventDefault();
    if (canSubmit) generateCoverLetter(file, jdText.trim());
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-white text-slate-900">
      <Header />

      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-8 max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Write a cover letter for any role
          </h1>
          <p className="mt-2 text-slate-600">
            Upload your resume and paste the job description. We'll write a
            letter tailored to the role.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[400px_1fr]">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-900/5 lg:sticky lg:top-24"
          >
            <ResumeUpload file={file} onChange={setFile} disabled={isLoading} />

            <div>
              <label
                htmlFor="jd"
                className="mb-2 block text-sm font-semibold text-slate-800"
              >
                Job description
              </label>
              <textarea
                id="jd"
                rows={11}
                value={jdText}
                disabled={isLoading}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste the full job description here"
                className="w-full resize-y rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 disabled:bg-slate-50"
              />
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
            >
              {isLoading && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              )}
              {isLoading ? "Writing your letter…" : "Generate cover letter"}
            </button>

            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-inset ring-red-200"
              >
                {error}
              </p>
            )}
          </form>

          <section aria-live="polite">
            {isLoading && <GeneratingState />}

            {!isLoading && coverLetter && (
              <CoverLetterResult data={coverLetter} />
            )}

            {!isLoading && !coverLetter && (
              <div className="rounded-2xl border border-dashed border-blue-200 bg-white/60 px-6 py-20 text-center text-slate-500">
                Your cover letter will appear here.
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
