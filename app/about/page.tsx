import { ContactCta, Journey, Skills } from "@/components/Sections";
import { getContent } from "@/lib/content";
export const metadata = { title: "About", alternates: { canonical: "/about" } };
export default async function Page() {
  const c = await getContent();
  return (
    <>
      <section className="px-gutter pb-24 pt-32">
        <h1 className="h2 mb-16">{c.about.title}</h1>
        <p className="lead md:ml-[33%]">{c.about.lead}</p>
      </section>
      {c.about.sections.map((t, i) => (
        <section key={i} className="section grid gap-6 md:grid-cols-3"><h2 className="font-display text-3xl">{t.title}</h2><p data-reveal className="text-mute md:col-span-2">{t.text}</p></section>))}
      <Skills /><Journey /><ContactCta />
    </>
  );
}
