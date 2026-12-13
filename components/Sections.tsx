import Link from "next/link";
import type { Project } from "@/lib/schema";
import { getContent } from "@/lib/content";

export function Visual({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <div data-mask className={`relative overflow-hidden border border-line bg-surface ${className}`}>
      {project.thumbnail ? (
        <img src={project.thumbnail} alt={`${project.title} screenshot`} loading="lazy" className="absolute inset-0 size-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" />
      ) : (
        <p className="absolute inset-0 grid place-items-center p-6 text-center font-mono text-xs text-mute">Screenshot placeholder: {project.title}</p>
      )}
    </div>
  );
}
export async function Skills() {
  const c = await getContent();
  return (
    <section className="section">
      <h2 className="h2 mb-16">{c.skillsTitle}</h2>
      <dl>{c.skills.map(({ label: k, items: v }) => (
        <div key={k} data-reveal className="grid gap-2 border-t border-line py-8 md:grid-cols-3">
          <dt className="text-mute">{k}</dt><dd className="lead md:col-span-2">{v}</dd>
        </div>))}
      </dl>
    </section>
  );
}
export async function Journey() {
  const c = await getContent();
  return (
    <section className="section md:grid md:grid-cols-2 md:gap-16">
      <h2 className="h2 mb-16 self-start md:sticky md:top-24">{c.journeyTitle}</h2>
      <ol className="border-l border-line">{c.journey.map((j) => (
        <li key={j.title} data-reveal className="relative pb-16 pl-8 before:absolute before:-left-1 before:top-2 before:size-2 before:bg-paper">
          <p className="font-mono text-sm text-mute">{j.year}</p><h3 className="font-display text-3xl">{j.title}</h3><p className="text-mute">{j.detail}</p>
        </li>))}
      </ol>
    </section>
  );
}
export async function ContactCta() {
  const c = await getContent();
  return (
    <section className="bg-paper px-gutter py-24 text-ink md:py-40">
      <h2 className="h2 mb-8">{c.cta.title}</h2>
      <p className="mb-8">{c.cta.text}</p>
      <Link href="/contact" data-magnetic className="inline-block border border-ink px-8 py-4 hover:bg-ink hover:text-paper">{c.cta.button}</Link>
    </section>
  );
}
