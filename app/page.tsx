import Link from "next/link";
import { ContactCta, Journey, Skills, Visual } from "@/components/Sections";
import { getContent } from "@/lib/content";

const layout = ["md:col-span-12", "md:col-span-5", "md:col-span-6 md:col-start-7 md:mt-40"];
const shape = ["aspect-[16/9]", "aspect-[4/5]", "aspect-square"];

export default async function Home() {
  const c = await getContent();
  return (
    <>
      <section className="flex min-h-dvh flex-col justify-end px-gutter pb-12 pt-24">
        <h1 className="font-display text-display font-bold leading-[0.9] tracking-tighter">
          {c.home.headline.map((t, i) => (
            <span key={i} className={`block overflow-hidden pb-2 ${i ? "md:pl-[12vw]" : ""}`}><span className="rise break-words" style={{ animationDelay: `${i * 0.12}s` }}>{t} </span></span>
          ))}
        </h1>
        <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <p className="max-w-md text-mute">{c.home.intro}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/projects" data-magnetic className="btn">{c.home.primary}</Link>
            <Link href="/contact" data-magnetic className="btn">{c.home.secondary}</Link>
          </div>
        </div>
      </section>
      <section className="section grid gap-12 md:grid-cols-3">
        <h2 className="font-display text-3xl">{c.home.aboutTitle}</h2>
        <p data-reveal className="lead md:col-span-2">{c.home.aboutText}</p>
      </section>
      <section className="section">
        <h2 className="h2 mb-16">{c.home.worksTitle}</h2>
        <div className="grid gap-x-8 gap-y-24 md:grid-cols-12">
          {c.projects.filter((p) => p.featured).map((p, i) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} data-cursor className={`group block self-start ${layout[i % 3]}`}>
              <Visual project={p} className={shape[i % 3]} />
              <h3 className="mt-5 font-display text-3xl transition-transform group-hover:translate-x-3 md:text-5xl">{p.title}</h3>
              <p className="mt-2 max-w-md text-mute">{p.description}</p>
              <p className="mt-2 text-sm">{p.category}. View project</p>
            </Link>
          ))}
        </div>
      </section>
      <Skills /><Journey /><ContactCta />
    </>
  );
}
