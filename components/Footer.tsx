import { getContent } from "@/lib/content";
export async function Footer() {
  const { site } = await getContent();
  return (
    <footer className="flex flex-wrap justify-between gap-4 border-t border-line px-gutter py-8 text-sm text-mute">
      <span>{site.monogram} © {new Date().getFullYear()} {site.name}</span><a href="#">Back to top</a>
    </footer>
  );
}
