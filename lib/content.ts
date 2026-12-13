import "server-only";
import { cache } from "react";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { unstable_noStore as noStore } from "next/cache";
import { createClient } from "redis";
import { projects } from "@/data/projects";
import { contacts, journey, skills, site } from "@/data/site";
import { conform, schema, type Content } from "./schema";

const seed: Content = conform(schema, {
  site: { ...site, description: "Web applications, desktop tools, Discord bots, automation and games." },
  nav: { home: "Home", about: "About", projects: "Projects", contact: "Contact" },
  home: { headline: ["Building digital", "experiences."], intro: "Developer, problem solver, and digital creator. I turn ideas into functional digital experiences.", primary: "Explore projects", secondary: "Get in touch", aboutTitle: "A little about what I do.", aboutText: "I enjoy building things from scratch: web applications, automation systems, games and experimental digital projects.", worksTitle: "Selected works." },
  skillsTitle: "Tools of the trade.", skills: Object.entries(skills).map(([label, items]) => ({ label, items })),
  journeyTitle: "The journey so far.", journey,
  cta: { title: "Have something in mind?", text: "Let’s create something meaningful together.", button: "Get in touch" },
  about: { title: "About.", lead: "I build things from scratch, from web applications and Discord automation to games and experiments.", sections: ["Background", "How I work", "Current interests"].map((title) => ({ title, text: "[Write this section]" })) },
  projectsTitle: "All projects.", contactTitle: "Say hello.", contacts,
  notFound: { title: "404.", text: "This page does not exist.", button: "Back home" },
  projects,
});

const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
async function rest(command: string[]) {
  const r = await fetch(url!, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(command), cache: "no-store" });
  if (!r.ok) throw new Error("Content storage request failed");
  return (await r.json()).result as string | null;
}
// Vercel's "Redis" integration provides REDIS_URL, a TCP connection.
const open = () => createClient({ url: process.env.REDIS_URL, socket: { connectTimeout: 5000, reconnectStrategy: false } });
let connection: Promise<ReturnType<typeof open>> | undefined;
async function tcp() {
  const current = await connection?.catch(() => undefined);
  if (current?.isReady) return current;
  const client = open();
  client.on("error", (e) => console.error("Redis:", e.message));
  connection = client.connect().then(() => client);
  return connection;
}
async function redis(command: string[]) {
  if (url) return rest(command);
  return (await (await tcp()).sendCommand(command)) as string | null;
}
const hasRedis = Boolean(url || process.env.REDIS_URL);

// A failed read throws, so defaults can never be saved over real content.
export const getContent = cache(async (): Promise<Content> => {
  noStore();
  let raw: string | null = null;
  if (hasRedis) raw = await redis(["GET", "content"]);
  else try { raw = await readFile(".data/content.json", "utf8"); }
  catch (e) { if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e; }
  return raw ? conform(schema, JSON.parse(raw)) : seed;
});
export async function saveContent(content: Content) {
  const raw = JSON.stringify(content);
  if (hasRedis) return void (await redis(["SET", "content", raw]));
  if (process.env.VERCEL) throw new Error("Connect a Redis store in Vercel before saving.");
  await mkdir(".data", { recursive: true });
  await writeFile(".data/content.json", raw);
}
