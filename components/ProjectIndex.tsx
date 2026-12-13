"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { Project } from "@/lib/schema";

export function ProjectIndex({ projects }: { projects: Project[] }) {
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");
  const list = projects.filter((p) => (category === "All" || p.category === category) && `${p.title} ${p.description}`.toLowerCase().includes(query.toLowerCase()));
  if (sort !== "default") list.sort((a, b) => sort === "new" ? +b.year - +a.year : (+a.year || 9999) - (+b.year || 9999));
  return (
    <MotionConfig reducedMotion="user">
      <div className="mb-6 flex flex-wrap gap-3">
        <input type="search" aria-label="Search projects" placeholder="Search projects" value={query} onChange={(e) => setQuery(e.target.value)} className="border border-line bg-transparent px-4 py-2" />
        <select aria-label="Sort by year" value={sort} onChange={(e) => setSort(e.target.value)} className="border border-line bg-ink px-4 py-2">
          <option value="default">Default order</option><option value="new">Newest first</option><option value="old">Oldest first</option>
        </select>
      </div>
      <div className="mb-12 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} aria-pressed={c === category} className="border border-line px-4 py-2 text-sm aria-pressed:bg-paper aria-pressed:text-ink">{c}</button>
        ))}
      </div>
      <ul>
        <AnimatePresence initial={false}>
          {list.map((p) => (
            <motion.li key={p.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border-t border-line">
              <Link href={`/projects/${p.slug}`} data-cursor className="group grid gap-3 py-10 md:grid-cols-2">
                <h2 className="font-display text-3xl transition-transform group-hover:translate-x-3 md:text-5xl">{p.title}</h2>
                <div><p>{p.description}</p><p className="mt-2 text-sm text-mute">{p.category}, {p.year || "year to be added"}</p></div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {!list.length && <p className="lead">No matching projects. Try another search or choose All.</p>}
    </MotionConfig>
  );
}
