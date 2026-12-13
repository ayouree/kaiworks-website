import { getContent } from "@/lib/content";
export const metadata = { title: "Contact", alternates: { canonical: "/contact" } };
export default async function Page() {
  const c = await getContent();
  return (
    <section className="min-h-dvh px-gutter pb-24 pt-32">
      <h1 className="h2 mb-20">{c.contactTitle}</h1>
      <ul>{c.contacts.map((c) => (
        <li key={c.label} className="border-t border-line">
          {c.href ? <a href={c.href} className="block py-8 font-display text-4xl hover:bg-paper hover:text-ink md:text-7xl">{c.label}</a>
            : <p className="py-8 font-display text-4xl md:text-7xl">{c.label} <span className="block font-mono text-sm text-mute md:inline">[not provided yet]</span></p>}
        </li>))}
      </ul>
    </section>
  );
}
