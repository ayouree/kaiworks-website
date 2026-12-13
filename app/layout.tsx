import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Header } from "@/components/Header";
import { Effects } from "@/components/Effects";
import { Footer } from "@/components/Footer";
import { getContent } from "@/lib/content";
import { siteUrl } from "@/data/site";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  openGraph: { type: "website", siteName: site.name },
  twitter: { card: "summary" },
  title: { default: `${site.name} | Developer Portfolio`, template: `%s | ${site.name}` },
  description: "Web applications, desktop tools, Discord bots, automation and games.",
  };
}
export const viewport: Viewport = { themeColor: "#080808" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { site, nav } = await getContent();
  return (
    <html lang="en">
      <body className="antialiased"><Header site={site} labels={nav} /><main>{children}</main><Footer /><Effects /></body>
    </html>
  );
}
