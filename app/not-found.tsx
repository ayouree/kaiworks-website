import Link from "next/link";
import { getContent } from "@/lib/content";
export default async function NotFound() {
  const c = await getContent();
  return <section className="flex min-h-dvh flex-col items-start justify-end px-gutter pb-16"><h1 className="h2 mb-6">{c.notFound.title}</h1><p className="mb-8">{c.notFound.text}</p><Link href="/" className="btn">{c.notFound.button}</Link></section>;
}
