"use server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { isAdmin, startSession } from "@/lib/auth";
import { saveContent } from "@/lib/content";
import { conform, schema } from "@/lib/schema";

// Per-instance limit only; use a long random password.
const tries = new Map<string, { n: number; until: number }>();
export async function login(_: string, form: FormData) {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "local";
  const t = tries.get(ip);
  const entry = t && t.until > Date.now() ? t : { n: 0, until: Date.now() + 900_000 };
  if (entry.n >= 5) return "Too many attempts. Try again in 15 minutes.";
  if (!(await startSession(String(form.get("password"))))) {
    tries.set(ip, { ...entry, n: entry.n + 1 });
    return "Wrong password.";
  }
  redirect("/admin");
}
export async function logout() { (await cookies()).delete("admin"); redirect("/admin"); }

const link = (s: string) => !s || /^(https?:\/\/|mailto:|\/(?!\/))/.test(s);
export async function save(input: unknown) {
  if (!(await isAdmin())) return "Your session ended. Copy your changes, reload and log in again.";
  const c = conform(schema, input);
  const slugs = c.projects.map((p) => p.slug);
  if (c.projects.some((p) => !p.title.trim() || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug))) return "Every project needs a title and a slug (lowercase letters, numbers, hyphens).";
  if (new Set(slugs).size !== slugs.length) return "Project slugs must be unique.";
  const urls = [...c.contacts.map((x) => x.href), ...c.projects.flatMap((p) => [p.repoUrl, p.liveUrl, p.thumbnail, ...p.gallery])];
  if (!urls.every(link)) return "Links must start with https://, http://, mailto: or /.";
  try { await saveContent(c); } catch (e) { return (e as Error).message; }
  return "Saved. The site is updated.";
}
