import { ProjectIndex } from "@/components/ProjectIndex";
import { getContent } from "@/lib/content";
export const metadata = { title: "Projects", alternates: { canonical: "/projects" } };
export default async function Page() {
  const c = await getContent();
  return <section className="px-gutter pb-32 pt-32"><h1 className="h2 mb-16">{c.projectsTitle}</h1><ProjectIndex projects={c.projects} /></section>;
}
