import { getContent } from "@/lib/content";
import { siteUrl } from "@/data/site";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  const { projects } = await getContent();
  if (!siteUrl) return [];
  return ["", "/about", "/projects", "/contact", ...projects.map((p) => `/projects/${p.slug}`)].map((path) => ({ url: new URL(path, siteUrl).href }));
}
