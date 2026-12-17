export type ResumeData = {
  personal: {
    name: string;
    email: string;
    phone: string;
    title: string;
    summary: string;
  };
  education: {
    degree: string;
    institute: string;
    year: string;
  }[];
  experience: {
    role: string;
    company: string;
    duration: string;
    bullets: string[];
  }[];
  skills: string[];
  projects: {
    name: string;
    tech: string;
    description: string;
  }[];
};

export const emptyResume: ResumeData = {
  personal: { name: "", email: "", phone: "", title: "", summary: "" },
  education: [{ degree: "", institute: "", year: "" }],
  experience: [{ role: "", company: "", duration: "", bullets: [""] }],
  skills: [],
  projects: [{ name: "", tech: "", description: "" }],
};
