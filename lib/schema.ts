// The shape of all editable content. Each array lists one blank item.
export const schema = {
  site: { name: "", monogram: "", description: "" },
  nav: { home: "", about: "", projects: "", contact: "" },
  home: { headline: [""], intro: "", primary: "", secondary: "", aboutTitle: "", aboutText: "", worksTitle: "" },
  skillsTitle: "", skills: [{ label: "", items: "" }],
  journeyTitle: "", journey: [{ year: "", title: "", detail: "" }],
  cta: { title: "", text: "", button: "" },
  about: { title: "", lead: "", sections: [{ title: "", text: "" }] },
  projectsTitle: "", contactTitle: "", contacts: [{ label: "", href: "" }],
  notFound: { title: "", text: "", button: "" },
  projects: [{ title: "", slug: "", category: "", year: "", description: "", featured: false, features: [""], technologies: [""], thumbnail: "", gallery: [""], repoUrl: "", liveUrl: "",
    study: { Problem: "", Objectives: "", Process: "", Challenges: "", Outcomes: "" },
    hideProblem: false, hideObjectives: false, hideProcess: false, hideChallenges: false, hideOutcomes: false }],
};
export type Content = typeof schema;
export type Project = Content["projects"][number];

export function conform<T>(shape: T, value: unknown): T {
  if (Array.isArray(shape)) return (Array.isArray(value) ? value.map((v) => conform(shape[0], v)) : []) as T;
  if (typeof shape === "object" && shape) return Object.fromEntries(Object.entries(shape).map(([k, s]) => [k, conform(s, (value as Record<string, unknown> | null)?.[k])])) as T;
  if (typeof shape === "boolean") return (value === true) as T;
  return String(value ?? "") as T;
}
