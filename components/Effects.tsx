"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Effects() {
  const path = usePathname();
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Only animate what starts below the fold, so nothing flashes.
      gsap.utils.toArray<HTMLElement>("[data-reveal],[data-mask]").filter((el) => el.getBoundingClientRect().top > innerHeight).forEach((el) => {
        const from = "mask" in el.dataset ? { clipPath: "inset(100% 0 0 0)" } : { y: 48, opacity: 0 };
        gsap.from(el, { ...from, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el.parentElement, start: "top 80%", once: true } });
      });
    });
    mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const c = cursor.current!;
      const x = gsap.quickTo(c, "x", { duration: 0.25 }), y = gsap.quickTo(c, "y", { duration: 0.25 });
      const move = (e: PointerEvent) => {
        x(e.clientX); y(e.clientY);
        c.style.opacity = "1";
        c.dataset.view = String(!!(e.target as Element).closest("[data-cursor]"));
      };
      addEventListener("pointermove", move);
      const offs = gsap.utils.toArray<HTMLElement>("[data-magnetic]").map((el) => {
        const mx = gsap.quickTo(el, "x", { duration: 0.3 }), my = gsap.quickTo(el, "y", { duration: 0.3 });
        const pull = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          mx((e.clientX - r.left - r.width / 2) * 0.2); my((e.clientY - r.top - r.height / 2) * 0.2);
        };
        const reset = () => { mx(0); my(0); };
        el.addEventListener("pointermove", pull); el.addEventListener("pointerleave", reset);
        return () => { el.removeEventListener("pointermove", pull); el.removeEventListener("pointerleave", reset); };
      });
      return () => { removeEventListener("pointermove", move); offs.forEach((f) => f()); c.style.opacity = "0"; };
    });
    return () => mm.revert();
  }, [path]);
  return (
    <div ref={cursor} aria-hidden className="group pointer-events-none fixed left-0 top-0 z-30 opacity-0">
      <div className="grid size-6 -translate-1/2 place-items-center rounded-full border border-paper text-xs transition-all group-data-[view=true]:size-20 group-data-[view=true]:bg-paper group-data-[view=true]:text-ink">
        <span className="opacity-0 group-data-[view=true]:opacity-100">View</span>
      </div>
    </div>
  );
}
