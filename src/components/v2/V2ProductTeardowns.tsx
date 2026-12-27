"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { caseStudiesData } from "@/components/interactive-presentation/caseStudiesData";
import { DECKS } from "@/content/teardowns/decks";

const DECK_IDS = new Set(DECKS.map((d) => d.id));

const DISPLAY_NAMES: Record<string, string> = {
  staples: "Staples",
  bestbuy: "Best Buy",
  walmart: "Walmart",
  rufus: "Amazon Rufus",
  rover: "Rover",
  chewy: "Chewy",
  zomato: "Zomato",
};

export default function V2ProductTeardowns() {
  const [activeId, setActiveId] = useState(caseStudiesData[0].id);
  const [slideIndex, setSlideIndex] = useState(0);

  const activeDeck = useMemo(
    () => caseStudiesData.find((c) => c.id === activeId) || caseStudiesData[0],
    [activeId],
  );
  const activeSlide = activeDeck.slides[slideIndex] || activeDeck.slides[0];
  const deckMeta = useMemo(
    () => DECKS.find((d) => d.id === activeId),
    [activeId],
  );

  // Hash deep-link support: /v2#teardown-rover
  useEffect(() => {
    const openFromHash = () => {
      const m = window.location.hash.match(/^#teardown-([a-z0-9-]+)$/);
      if (!m) return;
      const found = caseStudiesData.find((c) => c.id === m[1]);
      if (!found) return;
      setActiveId(found.id);
      setSlideIndex(0);
      requestAnimationFrame(() =>
        document.getElementById("teardowns")?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  // Keyboard arrow navigation when focus isn't inside an input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        setSlideIndex((prev) => Math.min(prev + 1, activeDeck.slides.length - 1));
      } else if (e.key === "ArrowLeft") {
        setSlideIndex((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDeck.slides.length]);

  const selectDeck = (id: string) => {
    setActiveId(id);
    setSlideIndex(0);
    window.history.replaceState(null, "", `#teardown-${id}`);
  };

  return (
    <section
      id="teardowns"
      aria-labelledby="v2-teardowns-heading"
      className="relative w-full scroll-mt-24 border-t border-[#111111]/12 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        {/* Editorial header directly above the deck viewer (fixes v1 misplaced CareerTimeline) */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 lg:flex-row lg:items-end">
          <div className="max-w-[68ch]">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9C2F55]">
              03 / Product teardowns
            </p>
            <h2
              id="v2-teardowns-heading"
              className="mt-2 font-v2-serif text-4xl leading-[1.06] tracking-[-0.015em] text-[#111111] sm:text-5xl md:text-[3.5rem]"
            >
              Product thinking, worked in public.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#4A4A4A]">
              Independent teardowns of consumer products I did not work on, written to practice product analysis. Browse{" "}
              <Link href="/teardowns" className="font-medium text-[#9C2F55] underline underline-offset-4 hover:text-[#111111]">
                all product teardowns
              </Link>{" "}
              (Spotify, Airbnb, Best Buy, Amazon, Rufus, Staples, Walmart), or read my employer{" "}
              <Link href="/case-studies" className="font-medium text-[#9C2F55] underline underline-offset-4 hover:text-[#111111]">
                product case studies
              </Link>
              .
            </p>
          </div>
          {DECK_IDS.has(activeDeck.id) && (
            <Link
              href={`/teardowns/decks/${activeDeck.id}`}
              className="inline-flex min-h-[40px] shrink-0 items-center self-start rounded-[6px] border border-[#111111]/20 bg-white px-4 py-2 text-sm font-medium text-[#111111] transition-colors hover:border-[#9C2F55] hover:text-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55] lg:self-end"
            >
              Read as an article →
            </Link>
          )}
        </div>

        {/* Clean numbered hairline tab bar (zero emojis) */}
        <nav
          aria-label="Product teardown decks"
          className="mb-6 flex overflow-x-auto border-b border-[#111111]/12"
        >
          <div className="flex min-w-max gap-1">
            {caseStudiesData.map((study, idx) => {
              const isActive = study.id === activeId;
              const label = DISPLAY_NAMES[study.id] ?? study.name;
              return (
                <a
                  key={study.id}
                  id={`teardown-${study.id}`}
                  href={`#teardown-${study.id}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    selectDeck(study.id);
                  }}
                  className={`flex min-h-[44px] items-center gap-2 whitespace-nowrap border-b-2 px-3.5 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9C2F55] ${
                    isActive
                      ? "border-[#9C2F55] font-medium text-[#111111]"
                      : "border-transparent text-[#666666] hover:border-[#111111]/20 hover:text-[#111111]"
                  }`}
                >
                  <span className={`font-mono text-[11px] tabular-nums ${isActive ? "text-[#9C2F55]" : "text-[#666666]"}`}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{label}</span>
                </a>
              );
            })}
          </div>
        </nav>

        {/* Main 12-column viewer */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Slide stage (8 cols, crisp hairline border, zero fake browser chrome) */}
          <div className="lg:col-span-8">
            <div className="relative aspect-video w-full overflow-hidden rounded-[10px] border border-[#111111]/12 bg-[#FAF9F7]">
              {activeSlide.imageSrc && (
                <Image
                  key={`${activeDeck.id}-${activeSlide.id}`}
                  src={activeSlide.imageSrc}
                  alt={activeSlide.title}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-contain p-2 sm:p-3"
                />
              )}
            </div>

            {/* Prev / counter / Next controls */}
            <div className="mt-4 flex items-center justify-between border-b border-[#111111]/12 pb-3">
              <button
                type="button"
                onClick={() => setSlideIndex((p) => Math.max(0, p - 1))}
                disabled={slideIndex === 0}
                className="inline-flex min-h-[40px] items-center rounded-[6px] border border-[#111111]/15 px-3.5 py-1.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
              >
                ← Previous
              </button>
              <p className="font-mono text-xs text-[#666666] tabular-nums">
                Slide {String(slideIndex + 1).padStart(2, "0")} / {String(activeDeck.slides.length).padStart(2, "0")}
              </p>
              <button
                type="button"
                onClick={() => setSlideIndex((p) => Math.min(activeDeck.slides.length - 1, p + 1))}
                disabled={slideIndex === activeDeck.slides.length - 1}
                className="inline-flex min-h-[40px] items-center rounded-[6px] border border-[#111111]/15 px-3.5 py-1.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
              >
                Next →
              </button>
            </div>

            {/* Thumbnail strip */}
            <div className="mt-4 flex gap-2.5 overflow-x-auto pb-1">
              {activeDeck.slides.map((slide, idx) => {
                const isActive = idx === slideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`View slide ${idx + 1} of ${activeDeck.slides.length}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setSlideIndex(idx)}
                    className={`relative h-[50px] w-[84px] shrink-0 overflow-hidden rounded-[6px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55] ${
                      isActive ? "border-[#9C2F55] ring-1 ring-[#9C2F55]" : "border-[#111111]/15 opacity-75 hover:opacity-100"
                    }`}
                  >
                    {slide.imageSrc && (
                      <Image
                        src={slide.imageSrc}
                        alt=""
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right editorial slide rail (4 cols) */}
          <aside className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
              Deck summary
            </p>
            <h3 className="mt-1.5 font-display text-lg font-medium text-[#111111]">
              {deckMeta?.title ?? activeDeck.name}
            </h3>
            {deckMeta?.description && (
              <p className="mt-2 text-sm leading-[1.6] text-[#4A4A4A]">
                {deckMeta.description}
              </p>
            )}

            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
              Slides in this deck
            </p>
            <ol className="mt-2 divide-y divide-[#111111]/10 border-y border-[#111111]/10">
              {activeDeck.slides.map((slide, idx) => {
                const isActive = idx === slideIndex;
                return (
                  <li key={slide.id}>
                    <button
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      className={`flex min-h-[40px] w-full items-center gap-3 px-2 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9C2F55] ${
                        isActive ? "bg-[#FAF9F7] font-medium text-[#9C2F55]" : "text-[#4A4A4A] hover:text-[#111111]"
                      }`}
                    >
                      <span className="font-mono text-[11px] tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate">Slide {idx + 1}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
