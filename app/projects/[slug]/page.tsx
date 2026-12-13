import Link from "next/link";
import { notFound } from "next/navigation";
import { Visual } from "@/components/Sections";
import { getContent } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = (await getContent()).projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.description, alternates: { canonical: `/projects/${slug}` } } : {};
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const { projects } = await getContent();
  const i = projects.findIndex((x) => x.slug === slug);
  const p = projects[i];
  if (!p) notFound();
  const n = projects.length;
  const related = projects.filter((x) => x.slug !== slug && x.category === p.category);
  const ld = { "@context": "https://schema.org", "@type": "CreativeWork", name: p.title, description: p.description };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <header className="px-gutter pb-16 pt-32">
        <h1 className="h2 mb-10 break-words">{p.title}</h1>
        <Visual project={p} className="aspect-[16/9]" />
      </header>
      <div className="section grid gap-12 md:grid-cols-3">
        <aside className="self-start text-sm md:sticky md:top-24">
          <dl className="space-y-4">
            {[["Category", p.category], ["Year", p.year || "To be added"], ["Technology", p.technologies.join(", ") || "To be added"]].map(([k, v]) => (
              <div key={k}><dt className="text-mute">{k}</dt><dd>{v}</dd></div>))}
          </dl>
          {([["GitHub", p.repoUrl], ["Live demo", p.liveUrl]] as const).map(([k, url]) => url
            ? <a key={k} href={url} className="btn mr-2 mt-4">{k}</a>
            : <p key={k} className="mt-4 text-mute">{k}: link not provided</p>)}
        </aside>
        <div className="space-y-20 md:col-span-2">
          <section data-reveal><h2 className="mb-4 text-mute">Overview</h2><p className="lead">{p.description}</p></section>
          <section data-reveal><h2 className="mb-4 text-mute">Features</h2>
            <ul>{p.features.map((f) => <li key={f} className="border-t border-line py-3 text-xl">{f}</li>)}</ul></section>
          {(["Problem", "Objectives", "Process", "Challenges", "Outcomes"] as const).filter((k) => !p[`hide${k}`]).map((k) => (
            <section key={k} data-reveal><h2 className="font-display text-3xl">{k}</h2><p className="text-mute">{p.study[k] || "[To be written]"}</p></section>))}
          <section><h2 className="mb-4 font-display text-3xl">Gallery</h2>
            {p.gallery.length ? p.gallery.map((src) => <img key={src} src={src} alt={`${p.title} gallery image`} className="mb-4 h-auto w-full" />) : <p className="text-mute">[Screenshots to be added]</p>}</section>
          {related.length > 0 && <section><h2 className="mb-4 text-mute">Related</h2>{related.map((r) => <Link key={r.slug} href={`/projects/${r.slug}`} className="block text-2xl underline">{r.title}</Link>)}</section>}
        </div>
      </div>
      <nav aria-label="More projects" className="section flex flex-wrap justify-between gap-6 font-display text-2xl">
        <Link href={`/projects/${projects[(i + n - 1) % n].slug}`}>Previous: {projects[(i + n - 1) % n].title}</Link>
        <Link href={`/projects/${projects[(i + 1) % n].slug}`}>Next: {projects[(i + 1) % n].title}</Link>
      </nav>
    </>
  );
}
