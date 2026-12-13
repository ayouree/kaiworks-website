"use client";
import { useState, useTransition } from "react";
import { schema, type Content } from "@/lib/schema";
import { logout, save } from "./actions";

const label = (k: string) => k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

// Open state is set once, so typing a title does not collapse the panel.
function Panel({ startOpen, children }: { startOpen: boolean; children: React.ReactNode }) {
  const [open] = useState(startOpen);
  return <details open={open} className="border border-line p-3">{children}</details>;
}

function Field({ name, shape, value, onChange }: { name: string; shape: unknown; value: any; onChange: (v: any) => void }) {
  if (typeof shape === "boolean") return <label className="flex gap-2"><input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />{label(name)}</label>;
  if (typeof shape === "string") return <label className="block text-sm text-mute">{label(name)}<textarea rows={1} value={value} onChange={(e) => onChange(e.target.value)} className="field field-sizing-content text-paper" /></label>;
  if (Array.isArray(shape)) return (
    <fieldset className="space-y-3 border-l border-line pl-4">
      <legend className="mb-2 font-display text-xl">{label(name)}</legend>
      {value.map((item: any, i: number) => (
        <Panel key={i} startOpen={typeof item === "string" || !(item.title || item.label)}>
          <summary className="cursor-pointer">{(typeof item === "string" ? item : item.title || item.label) || "New item"}</summary>
          <div className="mt-3 space-y-3">
            <Field name="value" shape={shape[0]} value={item} onChange={(v) => onChange(value.map((x: any, j: number) => (j === i ? v : x)))} />
            <button type="button" className="text-sm underline" onClick={() => confirm("Delete this item?") && onChange(value.filter((_: any, j: number) => j !== i))}>Delete</button>
          </div>
        </Panel>
      ))}
      <button type="button" className="border border-line px-4 py-2 text-sm" onClick={() => onChange([...value, structuredClone(typeof shape[0] === "object" ? blank(shape[0]) : "")])}>Add to {label(name).toLowerCase()}</button>
    </fieldset>
  );
  return (
    <div className="space-y-3">
      {Object.entries(shape as object).map(([k, s]) => <Field key={k} name={k} shape={s} value={value[k]} onChange={(v) => onChange({ ...value, [k]: v })} />)}
    </div>
  );
}
// New objects start with empty lists.
const blank = (shape: any): any => Array.isArray(shape) ? [] : typeof shape === "object" ? Object.fromEntries(Object.entries(shape).map(([k, s]) => [k, blank(s)])) : typeof shape === "boolean" ? false : "";

export function Editor({ initial }: { initial: Content }) {
  const [content, setContent] = useState(initial);
  const [tab, setTab] = useState<keyof Content>("projects");
  const [status, setStatus] = useState("");
  const [busy, start] = useTransition();
  return (
    <div className="max-w-3xl">
      <div className="sticky top-16 z-10 mb-8 flex flex-wrap items-center gap-3 bg-ink py-3">
        <select aria-label="Section" value={tab} onChange={(e) => setTab(e.target.value as keyof Content)} className="border border-line bg-ink px-3 py-2">
          {Object.keys(schema).map((k) => <option key={k} value={k}>{label(k)}</option>)}
        </select>
        <button disabled={busy} onClick={() => start(async () => setStatus(await save(content)))} className="btn">{busy ? "Saving" : "Save changes"}</button>
        <button onClick={() => logout()} className="text-sm underline">Log out</button>
        <p role="status" className="w-full text-sm">{status}</p>
      </div>
      <Field key={tab} name={tab} shape={schema[tab]} value={content[tab]} onChange={(v) => { setContent({ ...content, [tab]: v }); setStatus("Unsaved changes"); }} />
    </div>
  );
}
