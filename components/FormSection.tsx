"use client";

import { ResumeData } from "../lib/types";

type Props = {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
  onGenerateSummary: () => void;
  onImproveBullet: (expIndex: number, bulletIndex: number) => void;
  loadingTask: string | null;
};

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";

export default function FormSection({
  data,
  onChange,
  onGenerateSummary,
  onImproveBullet,
  loadingTask,
}: Props) {
  const updatePersonal = (field: string, value: string) => {
    onChange({ ...data, personal: { ...data.personal, [field]: value } });
  };

  const updateSkills = (value: string) => {
    onChange({
      ...data,
      skills: value.split(",").map((s) => s.trim()).filter(Boolean),
    });
  };

  return (
    <div className="space-y-6">
      {/* 1. Personal Info */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-2.5 mb-5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-xs font-bold">1</span>
          <h2 className="text-lg font-bold text-slate-900">Personal Information</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">Full Name</label>
            <input
              placeholder="e.g. Farah Saifuddin"
              value={data.personal.name}
              onChange={(e) => updatePersonal("name", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">Job Title</label>
            <input
              placeholder="e.g. Frontend Developer"
              value={data.personal.title}
              onChange={(e) => updatePersonal("title", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">Email</label>
            <input
              placeholder="farah@example.com"
              value={data.personal.email}
              onChange={(e) => updatePersonal("email", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">Phone</label>
            <input
              placeholder="+92 300 1234567"
              value={data.personal.phone}
              onChange={(e) => updatePersonal("phone", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">Professional Summary</label>
            <button
              type="button"
              onClick={onGenerateSummary}
              disabled={loadingTask === "summary"}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:from-violet-700 hover:to-indigo-700 disabled:opacity-60"
            >
              {loadingTask === "summary" ? "Generating..." : "✨ AI Summary Generate"}
            </button>
          </div>
          <textarea
            placeholder="Apne skills aur experience ke baare me 2–3 lines likhein, ya upar AI button dabayein..."
            value={data.personal.summary}
            onChange={(e) => updatePersonal("summary", e.target.value)}
            rows={3}
            className={inputClass}
          />
        </div>
      </section>

      {/* 2. Skills */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-xs font-bold">2</span>
          <h2 className="text-lg font-bold text-slate-900">Skills</h2>
        </div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">Comma-separated skills</label>
        <input
          placeholder="React, Next.js, TypeScript, Tailwind CSS, Node.js"
          value={data.skills.join(", ")}
          onChange={(e) => updateSkills(e.target.value)}
          className={inputClass}
        />
        {data.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {data.skills.map((s, i) => (
              <span key={i} className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-xs font-medium">
                {s}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* 3. Experience */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-xs font-bold">3</span>
          <h2 className="text-lg font-bold text-slate-900">Work Experience</h2>
        </div>
        <div className="space-y-5">
          {data.experience.map((exp, i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold uppercase text-slate-500">Experience #{i + 1}</span>
                {data.experience.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      const updated = data.experience.filter((_, idx) => idx !== i);
                      onChange({ ...data, experience: updated });
                    }}
                    className="text-xs text-red-600 hover:underline font-medium"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                <input
                  placeholder="Role (e.g. Frontend Intern)"
                  value={exp.role}
                  onChange={(e) => {
                    const updated = [...data.experience];
                    updated[i] = { ...updated[i], role: e.target.value };
                    onChange({ ...data, experience: updated });
                  }}
                  className={inputClass}
                />
                <input
                  placeholder="Company Name"
                  value={exp.company}
                  onChange={(e) => {
                    const updated = [...data.experience];
                    updated[i] = { ...updated[i], company: e.target.value };
                    onChange({ ...data, experience: updated });
                  }}
                  className={inputClass}
                />
                <input
                  placeholder="Duration (2024 - Present)"
                  value={exp.duration}
                  onChange={(e) => {
                    const updated = [...data.experience];
                    updated[i] = { ...updated[i], duration: e.target.value };
                    onChange({ ...data, experience: updated });
                  }}
                  className={inputClass}
                />
              </div>

              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                Bullet Points (ek line par ek point)
              </label>
              <textarea
                placeholder="Built responsive web pages using React and Tailwind..."
                value={exp.bullets.join("\n")}
                onChange={(e) => {
                  const updated = [...data.experience];
                  updated[i] = { ...updated[i], bullets: e.target.value.split("\n") };
                  onChange({ ...data, experience: updated });
                }}
                rows={3}
                className={inputClass}
              />

              {exp.bullets.filter(Boolean).length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {exp.bullets.map((b, j) =>
                    b.trim() ? (
                      <button
                        key={j}
                        type="button"
                        disabled={loadingTask === `bullet-${i}-${j}`}
                        onClick={() => onImproveBullet(i, j)}
                        className="inline-flex items-center gap-1 rounded-md bg-indigo-50 border border-indigo-200 px-2.5 py-1 text-xs font-medium text-indigo-700 hover:bg-indigo-100 disabled:opacity-50"
                      >
                        {loadingTask === `bullet-${i}-${j}` ? "Improving..." : `✨ Improve point ${j + 1}`}
                      </button>
                    ) : null
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...data,
              experience: [...data.experience, { role: "", company: "", duration: "", bullets: [""] }],
            })
          }
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          + Add Experience
        </button>
      </section>

      {/* 4. Projects */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-xs font-bold">4</span>
          <h2 className="text-lg font-bold text-slate-900">Projects</h2>
        </div>
        <div className="space-y-4">
          {data.projects.map((p, i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold uppercase text-slate-500">Project #{i + 1}</span>
                {data.projects.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      const updated = data.projects.filter((_, idx) => idx !== i);
                      onChange({ ...data, projects: updated });
                    }}
                    className="text-xs text-red-600 hover:underline font-medium"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input
                  placeholder="Project Name"
                  value={p.name}
                  onChange={(e) => {
                    const updated = [...data.projects];
                    updated[i] = { ...updated[i], name: e.target.value };
                    onChange({ ...data, projects: updated });
                  }}
                  className={inputClass}
                />
                <input
                  placeholder="Tech Stack (React, API, Tailwind)"
                  value={p.tech}
                  onChange={(e) => {
                    const updated = [...data.projects];
                    updated[i] = { ...updated[i], tech: e.target.value };
                    onChange({ ...data, projects: updated });
                  }}
                  className={inputClass}
                />
              </div>
              <textarea
                placeholder="Short description of what the project does..."
                value={p.description}
                onChange={(e) => {
                  const updated = [...data.projects];
                  updated[i] = { ...updated[i], description: e.target.value };
                  onChange({ ...data, projects: updated });
                }}
                rows={2}
                className={inputClass}
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...data,
              projects: [...data.projects, { name: "", tech: "", description: "" }],
            })
          }
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          + Add Project
        </button>
      </section>

      {/* 5. Education */}
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-xs font-bold">5</span>
          <h2 className="text-lg font-bold text-slate-900">Education</h2>
        </div>
        <div className="space-y-3">
          {data.education.map((edu, i) => (
            <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                placeholder="Degree (BS Computer Science)"
                value={edu.degree}
                onChange={(e) => {
                  const updated = [...data.education];
                  updated[i] = { ...updated[i], degree: e.target.value };
                  onChange({ ...data, education: updated });
                }}
                className={inputClass}
              />
              <input
                placeholder="Institute / University"
                value={edu.institute}
                onChange={(e) => {
                  const updated = [...data.education];
                  updated[i] = { ...updated[i], institute: e.target.value };
                  onChange({ ...data, education: updated });
                }}
                className={inputClass}
              />
              <input
                placeholder="Year (2022 - 2026)"
                value={edu.year}
                onChange={(e) => {
                  const updated = [...data.education];
                  updated[i] = { ...updated[i], year: e.target.value };
                  onChange({ ...data, education: updated });
                }}
                className={inputClass}
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...data,
              education: [...data.education, { degree: "", institute: "", year: "" }],
            })
          }
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          + Add Education
        </button>
      </section>
    </div>
  );
}