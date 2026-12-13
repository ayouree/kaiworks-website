"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

export function Header({ site, labels }: { site: { name: string; monogram: string }; labels: Record<"home" | "about" | "projects" | "contact", string> }) {
  const nav = (["home", "about", "projects", "contact"] as const).map((k) => ({ href: k === "home" ? "/" : `/${k}`, label: labels[k] }));
  const path = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 24));
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const main = document.querySelector("main");
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = matchMedia("(min-width: 48rem)");
    const resize = () => wide.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    addEventListener("keydown", esc);
    wide.addEventListener("change", resize);
    return () => {
      document.body.style.overflow = "";
      main?.removeAttribute("inert");
      removeEventListener("keydown", esc);
      wide.removeEventListener("change", resize);
    };
  }, [open]);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const links = (size: string) => nav.map((n) => (
    <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={active(n.href) ? "page" : undefined}
      className={`${size} border-b border-transparent aria-[current=page]:border-paper`}>{n.label}</Link>
  ));
  return (
    <header className={`fixed inset-x-0 top-0 z-20 border-b transition-colors ${solid || open ? "border-line bg-ink" : "border-transparent"}`}>
      <div className="flex h-16 items-center justify-between px-gutter">
        <Link href="/" className="font-display font-bold" aria-label={`${site.name}, home`}>{site.monogram}</Link>
        <nav aria-label="Main" className="hidden gap-8 text-sm md:flex">{links("")}</nav>
        <button className="py-2 text-sm md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu">
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="menu" aria-label="Mobile" className="flex h-[calc(100dvh-4rem)] flex-col items-start justify-end gap-4 overflow-y-auto bg-ink px-gutter pb-16 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0 : 0.5, ease: [0.76, 0, 0.24, 1] }}>
            {links("font-display text-5xl tracking-tight")}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
