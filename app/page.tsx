"use client";

import { useEffect, useState } from "react";
import FormSection from "../components/FormSection";
import LivePreview from "../components/LivePreview";
import { ResumeData, emptyResume } from "../lib/types";

export default function Home() {
  const [data, setData] = useState<ResumeData>(emptyResume);
  const [loaded, setLoaded] = useState(false);
  const [accent, setAccent] = useState<"blue" | "emerald" | "violet" | "slate">("blue");
  const [loadingTask, setLoadingTask] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [ats, setAts] = useState<{ score: number; tips: string[] } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("resume-data");
    if (saved) {
      try { setData(JSON.parse(saved)); } catch {}
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("resume-data", JSON.stringify(data));
  }, [data, loaded]);

  const callAi = async (task: string, payload: any) => {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task, data: payload }),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "AI error");
    return json.result as string;
  };

  const handleGenerateSummary = async () => {
    setAiError(null);
    setLoadingTask("summary");
    try {
      const summary = await callAi("summary", data);
      setData((prev) => ({ ...prev, personal: { ...prev.personal, summary } }));
    } catch (e: any) {
      setAiError(e.message);
    } finally {
      setLoadingTask(null);
    }
  };

  const handleImproveBullet = async (expIndex: number, bulletIndex: number) => {
    setAiError(null);
    setLoadingTask(`bullet-${expIndex}-${bulletIndex}`);
    try {
      const text = data.experience[expIndex].bullets[bulletIndex];
      const role = data.experience[expIndex].role;
      const improved = await callAi("improve", { text, role });
      setData((prev) => {
        const updated = [...prev.experience];
        const bullets = [...updated[expIndex].bullets];
        bullets[bulletIndex] = improved.replace(/^["']|["']$/g, "");
        updated[expIndex] = { ...updated[expIndex], bullets };
        return { ...prev, experience: updated };
      });
    } catch (e: any) {
      setAiError(e.message);
    } finally {
      setLoadingTask(null);
    }
  };

  const handleAtsCheck = async () => {
    setAiError(null);
    setLoadingTask("ats");
    try {
      const raw = await callAi("ats", data);
      const parsed = JSON.parse(raw);
      setAts(parsed);
    } catch (e: any) {
      setAiError(e.message);
    } finally {
      setLoadingTask(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50/40 to-indigo-50/50">
      {/* Top Navbar */}
      <header className="no-print sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-sm">
              R
            </div>
            <div>
              <h1 className="text-base font-extrabold text-slate-900 leading-tight">AI Resume Builder</h1>
              <p className="text-xs text-slate-500">Gemini powered · Live preview · PDF export</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleAtsCheck}
              disabled={loadingTask === "ats"}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60"
            >
              {loadingTask === "ats" ? "Checking..." : "⚡ ATS Score"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-slate-800"
            >
              📄 Download PDF
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {aiError && (
          <div className="no-print mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 flex justify-between items-center">
            <span>{aiError}</span>
            <button onClick={() => setAiError(null)} className="font-bold text-red-500 hover:text-red-700 ml-4">✕</button>
          </div>
        )}

        {ats && (
          <div className="no-print mb-6 rounded-2xl border border-indigo-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-slate-900">ATS Readiness Score:</span>
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-extrabold text-indigo-700">
                  {ats.score} / 100
                </span>
              </div>
              <button onClick={() => setAts(null)} className="text-xs font-semibold text-slate-500 hover:text-slate-800">
                Close ✕
              </button>
            </div>
            <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
              {ats.tips?.map((tip, i) => <li key={i}>{tip}</li>)}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form */}
          <div className="no-print lg:col-span-6">
            <FormSection
              data={data}
              onChange={setData}
              onGenerateSummary={handleGenerateSummary}
              onImproveBullet={handleImproveBullet}
              loadingTask={loadingTask}
            />
          </div>

          {/* Right Live Preview */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="no-print flex items-center justify-between mb-3 px-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Live Preview</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 mr-1">Accent:</span>
                {(["blue", "emerald", "violet", "slate"] as const).map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setAccent(color)}
                    title={color}
                    className={`h-5 w-5 rounded-full border-2 ${
                      accent === color ? "ring-2 ring-offset-2 ring-slate-400 scale-110" : ""
                    } ${
                      color === "blue" ? "bg-blue-600 border-blue-700" :
                      color === "emerald" ? "bg-emerald-600 border-emerald-700" :
                      color === "violet" ? "bg-violet-600 border-violet-700" :
                      "bg-slate-800 border-slate-900"
                    }`}
                  />
                ))}
              </div>
            </div>
            <LivePreview data={data} accent={accent} />
          </div>
        </div>
      </main>
    </div>
  );
}