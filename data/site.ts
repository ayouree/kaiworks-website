// Replace the bracketed placeholders with real details.
export const site = { name: "[Your name]", monogram: "[YN]" } as const;
export const nav = [
  { href: "/", label: "Home" }, { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" }, { href: "/contact", label: "Contact" },
] as const;

// null = not provided yet; the UI shows a placeholder instead of a link.
export const contacts: { label: string; href: string | null }[] = [
  { label: "Email", href: null }, { label: "GitHub", href: null }, { label: "LinkedIn", href: null },
];
export const skills = {
  Development: "JavaScript, Python, HTML, CSS, SQL",
  Frameworks: "Node.js, Discord.js, React / Next.js, Express.js",
  Databases: "MySQL, PostgreSQL, SQLite",
  Practice: "Git, REST APIs, Discord bots, automation, game development",
};
export const journey = ["Education", "Internship", "Development"].map((title) => ({ title, year: "[Year]", detail: "[Organisation and description]" }));
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
