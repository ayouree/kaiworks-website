"use client";
import { useRef, useState } from "react";

export function Gallery({ images, title }: { images: string[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const step = (by: number) => setIndex((i) => (i + by + images.length) % images.length);
  const alt = (i: number) => `${title} screenshot ${i + 1} of ${images.length}`;
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {images.map((src, i) => (
          <li key={i}>
            <button type="button" data-cursor onClick={() => { setIndex(i); dialog.current?.showModal(); }}
              className="block aspect-[4/3] w-full cursor-zoom-in border border-line bg-surface p-2 transition-colors hover:border-paper">
              <img src={src} alt={alt(i)} loading="lazy" className="size-full object-scale-down" />
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} aria-label={`${title} gallery`}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        className="m-auto w-fit max-w-[min(92vw,64rem)] border border-line bg-ink p-3 text-paper backdrop:bg-black/85">
        <img src={images[index]} alt={alt(index)} className="mx-auto max-h-[75dvh] max-w-full object-contain" />
        <div className="mt-3 flex items-center justify-between gap-6 text-sm">
          {images.length > 1 && <button type="button" onClick={() => step(-1)} className="px-2 py-2">← Previous</button>}
          <span className="text-mute">{index + 1} / {images.length}</span>
          {images.length > 1 && <button type="button" onClick={() => step(1)} className="px-2 py-2">Next →</button>}
          <button type="button" onClick={() => dialog.current?.close()} className="border border-line px-4 py-2">Close</button>
        </div>
      </dialog>
    </>
  );
}
