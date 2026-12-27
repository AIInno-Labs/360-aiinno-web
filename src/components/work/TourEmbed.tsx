"use client";

import Image from "next/image";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { TOUR_IFRAME_ALLOW } from "@/content/site";

/**
 * The live tour, loaded only when asked for: an embedded tour is heavy, and on
 * a phone it would capture the page scroll before the visitor chose it.
 */
export function TourEmbed({
  src: first,
  poster,
  title,
  tours,
}: {
  src: string;
  poster: string;
  title: string;
  /** Several tours of one place: buttons above the player switch between them. */
  tours?: { label: string; src: string }[];
}) {
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [src, setSrc] = useState(first);
  const current = tours?.find((t) => t.src === src);

  function choose(next: string) {
    if (next === src) return;
    setLoaded(false);
    setSrc(next);
    setLive(true);
  }

  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-card">
      {tours && tours.length > 1 ? (
        <div
          role="group"
          aria-label={`Tours of ${title}`}
          className="flex gap-2 overflow-x-auto overscroll-x-contain border-b border-line px-4 py-3 [scrollbar-width:none] sm:px-5 [&::-webkit-scrollbar]:hidden"
        >
          {tours.map((t) => {
            const on = t.src === src;
            return (
              <button
                key={t.src}
                type="button"
                aria-pressed={on}
                onClick={(e) => {
                  e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
                  choose(t.src);
                }}
                className={`h-9 shrink-0 rounded-full px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 ease-calm ${
                  on ? "bg-fg text-page" : "bg-raised text-fg2 hover:bg-line hover:text-fg"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      ) : null}
      <div className="relative aspect-[4/5] w-full sm:aspect-[16/9]">
        {live ? (
          <>
            {!loaded ? (
              <div className="absolute inset-0 flex items-center justify-center text-[14px] text-fg2">Loading the tour</div>
            ) : null}
            <iframe
              key={src}
              src={src}
              title={`${title}, ${current ? `${current.label.toLowerCase()} tour` : "live tour"}`}
              allow={TOUR_IFRAME_ALLOW}
              allowFullScreen
              onLoad={() => setLoaded(true)}
              className={`absolute inset-0 h-full w-full transition-opacity duration-300 ease-calm ${loaded ? "opacity-100" : "opacity-0"}`}
            />
          </>
        ) : (
          <button type="button" onClick={() => setLive(true)} className="group absolute inset-0 h-full w-full text-left">
            <Image src={poster} alt="" fill sizes="(min-width: 1320px) 1256px, 100vw" className="object-cover" />
            <span className="absolute inset-0 bg-ink/40 transition-colors duration-150 ease-calm group-hover:bg-ink/30" />
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <span className="inline-flex h-12 items-center rounded-[10px] bg-on-image px-5 text-[15px] font-medium text-ink">
                Load the live tour
              </span>
              <span className="text-[13px] text-on-image-2">Runs inside this page. Drag to look around</span>
            </span>
          </button>
        )}
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-3.5 sm:px-6">
        <span className="text-[14px] text-fg2">{current ? `${title}: ${current.label}` : title}</span>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[14px] text-fg transition-colors duration-150 ease-calm hover:text-accent-ink"
        >
          <Maximize2 size={16} strokeWidth={1.5} aria-hidden="true" />
          Full screen in a new tab
        </a>
      </div>
    </div>
  );
}
