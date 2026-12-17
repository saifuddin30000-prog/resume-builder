"use client";

import { ResumeData } from "../lib/types";
import { forwardRef } from "react";

type Props = {
  data: ResumeData;
  accent: "blue" | "emerald" | "violet" | "slate";
};

const accentMap = {
  blue: { text: "text-blue-700", border: "border-blue-700", bg: "bg-blue-50", chip: "bg-blue-50 text-blue-800" },
  emerald: { text: "text-emerald-700", border: "border-emerald-700", bg: "bg-emerald-50", chip: "bg-emerald-50 text-emerald-800" },
  violet: { text: "text-violet-700", border: "border-violet-700", bg: "bg-violet-50", chip: "bg-violet-50 text-violet-800" },
  slate: { text: "text-slate-800", border: "border-slate-800", bg: "bg-slate-100", chip: "bg-slate-100 text-slate-800" },
};

const LivePreview = forwardRef<HTMLDivElement, Props>(({ data, accent }, ref) => {
  const { personal, education, experience, skills, projects } = data;
  const c = accentMap[accent];

  return (
    <div
      ref={ref}
      id="resume-preview"
      className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-slate-200 min-h-[950px] text-slate-900 max-w-[210mm] mx-auto"
    >
      {/* Header */}
      <header className={`border-b-2 ${c.border} pb-5 mb-6`}>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          {personal.name || "Your Name"}
        </h1>
        <p className={`${c.text} font-semibold text-base mt-1`}>
          {personal.title || "Your Job Title"}
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600 mt-2">
          {personal.email && <span>✉ {personal.email}</span>}
          {personal.phone && <span>📞 {personal.phone}</span>}
        </div>
      </header>

      {/* Summary */}
      {personal.summary && (
        <section className="mb-6">
          <h2 className={`text-xs font-bold uppercase tracking-widest ${c.text} mb-2`}>Professional Summary</h2>
          <p className="text-sm leading-relaxed text-slate-700">{personal.summary}</p>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className={`text-xs font-bold uppercase tracking-widest ${c.text} mb-2`}>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((s, i) => (
              <span key={i} className={`${c.chip} px-2.5 py-1 rounded-md text-xs font-semibold`}>
                {s}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.some((e) => e.role || e.company) && (
        <section className="mb-6">
          <h2 className={`text-xs font-bold uppercase tracking-widest ${c.text} mb-3`}>Experience</h2>
          <div className="space-y-4">
            {experience.map((exp, i) =>
              exp.role || exp.company ? (
                <div key={i}>
                  <div className="flex flex-wrap justify-between items-baseline gap-1">
                    <p className="font-bold text-sm text-slate-900">
                      {exp.role} {exp.company && <span className={`${c.text} font-semibold`}>· {exp.company}</span>}
                    </p>
                    <p className="text-xs font-medium text-slate-500">{exp.duration}</p>
                  </div>
                  {exp.bullets.filter(Boolean).length > 0 && (
                    <ul className="list-disc list-outside ml-4 text-sm text-slate-700 mt-1.5 space-y-1">
                      {exp.bullets.filter(Boolean).map((b, j) => (
                        <li key={j}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : null
            )}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.some((p) => p.name) && (
        <section className="mb-6">
          <h2 className={`text-xs font-bold uppercase tracking-widest ${c.text} mb-3`}>Projects</h2>
          <div className="space-y-3">
            {projects.map((p, i) =>
              p.name ? (
                <div key={i}>
                  <p className="font-bold text-sm text-slate-900">
                    {p.name}{" "}
                    {p.tech && <span className="text-xs font-medium text-slate-500">({p.tech})</span>}
                  </p>
                  {p.description && <p className="text-sm text-slate-700 mt-0.5">{p.description}</p>}
                </div>
              ) : null
            )}
          </div>
        </section>
      )}

      {/* Education */}
      {education.some((e) => e.degree) && (
        <section>
          <h2 className={`text-xs font-bold uppercase tracking-widest ${c.text} mb-2`}>Education</h2>
          <div className="space-y-1.5">
            {education.map((edu, i) =>
              edu.degree ? (
                <div key={i} className="flex flex-wrap justify-between text-sm gap-1">
                  <p className="text-slate-800">
                    <span className="font-bold text-slate-900">{edu.degree}</span>
                    {edu.institute && ` — ${edu.institute}`}
                  </p>
                  <p className="text-slate-500 text-xs font-medium">{edu.year}</p>
                </div>
              ) : null
            )}
          </div>
        </section>
      )}
    </div>
  );
});

LivePreview.displayName = "LivePreview";
export default LivePreview;