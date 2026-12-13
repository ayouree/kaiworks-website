import { configured, isAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { Editor } from "./Editor";
import { Login } from "./Login";
export const metadata = { title: "Admin", robots: { index: false, follow: false } };
export default async function Page() {
  return (
    <section className="min-h-dvh px-gutter pb-24 pt-28">
      <h1 className="mb-8 font-display text-4xl font-bold">Admin</h1>
      {!configured() ? <p>Set ADMIN_PASSWORD (12+ characters) and SESSION_SECRET (32+ characters), then restart.</p>
        : (await isAdmin()) ? <Editor initial={await getContent()} /> : <Login />}
    </section>
  );
}
