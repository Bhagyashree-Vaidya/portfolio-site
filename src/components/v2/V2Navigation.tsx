"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { Great_Vibes } from "next/font/google";
import { PERSON, mailto } from "@/lib/site";

const cursiveFont = Great_Vibes({ weight: "400", subsets: ["latin"] });

export type SearchCatalogItem = {
  label: string;
  href: string;
  group: string;
  note?: string;
};

const desktopLinks = [
  { name: "About", href: "#identity" },
  { name: "Experience", href: "#resume" },
  { name: "Builds", href: "#work" },
  { name: "Teardowns", href: "#teardowns" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Insights", href: "/insights" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "#contact" },
];

const menuGroups = [
  {
    title: "On this page",
    links: [
      { label: "About & overview", href: "#identity" },
      { label: "Experience ledger", href: "#resume" },
      { label: "Featured builds", href: "#work" },
      { label: "Product teardowns", href: "#teardowns" },
      { label: "Practice areas & writing", href: "#expertise" },
      { label: "Education & research", href: "#education" },
      { label: "Recommendations", href: "#evidence" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "All pages",
    links: [
      { label: "Home (current v1)", href: "/" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Expertise", href: "/expertise" },
      { label: "Insights", href: "/insights" },
      { label: "Teardowns", href: "/teardowns" },
      { label: "Blog", href: "/blog" },
      { label: "Résumé (text)", href: "/resume" },
      { label: "Confirmation bias study", href: "/research/confirmation-bias-ai" },
      { label: "PAMA project", href: "/projects/pama" },
    ],
  },
];

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="14" y2="17" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.2" y2="16.2" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
    </svg>
  );
}

export default function V2Navigation({ searchCatalog }: { searchCatalog: SearchCatalogItem[] }) {
  const { scrollY, scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [compactPill, setCompactPill] = useState(false);
  const [sheet, setSheet] = useState<"none" | "menu" | "search">("none");
  const [query, setQuery] = useState("");
  const lastYRef = useRef(0);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 48);
  });

  // Mobile scroll-down shrink for the floating thumb pill (rAF-throttled)
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastYRef.current;
        if (y < 80) {
          setCompactPill(false);
        } else if (delta > 8) {
          setCompactPill(true);
        } else if (delta < -8) {
          setCompactPill(false);
        }
        lastYRef.current = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close sheet on Escape and lock body scroll while open
  useEffect(() => {
    if (sheet === "none") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSheet("none");
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    if (sheet === "search") {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [sheet]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchCatalog.slice(0, 12);
    return searchCatalog
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q) ||
          (item.note?.toLowerCase().includes(q) ?? false),
      )
      .slice(0, 14);
  }, [query, searchCatalog]);

  return (
    <>
      {/* Desktop & minimal mobile top bar */}
      <header
        data-nav-chrome
        className={`fixed top-0 left-0 right-0 z-40 flex justify-center transition-all duration-300 ${
          scrolled ? "pt-3 px-4" : "pt-0"
        }`}
      >
        <div
          className={`relative flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled
              ? "w-full max-w-[1160px] rounded-full border border-[#111111]/12 bg-white/95 px-5 py-2.5 shadow-[0_8px_24px_rgba(17,17,17,0.06)] backdrop-blur-md"
              : "w-full max-w-[1280px] border-b border-[#111111]/10 bg-white/95 px-5 py-3.5 backdrop-blur-md sm:px-8"
          }`}
        >
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/v2"
              className={`text-[1.95rem] leading-none text-[#9C2F55] transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55] ${cursiveFont.className}`}
              aria-label="Shree Vaidya v2 home"
            >
              Shree
            </Link>
            <span className="hidden rounded-full border border-[#111111]/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#666666] sm:inline-block">
              v2 preview
            </span>
            <Link
              href="/"
              className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#666666] underline-offset-4 transition-colors hover:text-[#9C2F55] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
            >
              v1 ↗
            </Link>
          </div>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
            {desktopLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="whitespace-nowrap text-[13px] font-medium text-[#4A4A4A] transition-colors hover:text-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={PERSON.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="hidden h-9 w-9 items-center justify-center rounded-[6px] text-[#4A4A4A] transition-colors hover:text-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55] lg:inline-flex"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href={mailto("Hello from shreevaidya.com")}
              className="inline-flex min-h-[38px] items-center rounded-[6px] bg-[#B83B67] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
            >
              Email
            </a>
          </div>

          {!shouldReduceMotion && scrolled && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
              <motion.div
                className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-[#9C2F55]"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
          )}
        </div>
      </header>

      {/* Mobile thumb-zone floating pill bottom bar */}
      <nav
        data-nav-chrome
        aria-label="Mobile quick navigation"
        className={`fixed bottom-[calc(12px+env(safe-area-inset-bottom))] left-1/2 z-40 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-[#111111]/15 bg-white/95 shadow-[0_12px_32px_rgba(17,17,17,0.12)] backdrop-blur-md transition-all duration-200 lg:hidden ${
          compactPill ? "px-2 py-1" : "px-2.5 py-1.5"
        }`}
      >
        <a
          href="#resume"
          aria-label="Jump to experience"
          className="flex min-h-[44px] min-w-[52px] flex-col items-center justify-center rounded-full px-2 text-[#4A4A4A] transition-colors active:bg-[#FAF9F7] hover:text-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
        >
          <BriefcaseIcon />
          {!compactPill && <span className="mt-0.5 text-[10px] font-medium leading-none">Work</span>}
        </a>
        <a
          href="#work"
          aria-label="Jump to builds"
          className="flex min-h-[44px] min-w-[52px] flex-col items-center justify-center rounded-full px-2 text-[#4A4A4A] transition-colors active:bg-[#FAF9F7] hover:text-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
        >
          <GridIcon />
          {!compactPill && <span className="mt-0.5 text-[10px] font-medium leading-none">Builds</span>}
        </a>
        <Link
          href="/blog"
          aria-label="Open blog"
          className="flex min-h-[44px] min-w-[52px] flex-col items-center justify-center rounded-full px-2 text-[#4A4A4A] transition-colors active:bg-[#FAF9F7] hover:text-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
        >
          <BookIcon />
          {!compactPill && <span className="mt-0.5 text-[10px] font-medium leading-none">Blog</span>}
        </Link>
        <button
          type="button"
          aria-label="Open full menu"
          aria-expanded={sheet === "menu"}
          onClick={() => setSheet(sheet === "menu" ? "none" : "menu")}
          className={`flex min-h-[44px] min-w-[52px] flex-col items-center justify-center rounded-full px-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55] ${
            sheet === "menu" ? "bg-[#FAF9F7] text-[#9C2F55]" : "text-[#4A4A4A] hover:text-[#9C2F55]"
          }`}
        >
          <MenuIcon />
          {!compactPill && <span className="mt-0.5 text-[10px] font-medium leading-none">Menu</span>}
        </button>
        <button
          type="button"
          aria-label="Search and jump"
          aria-expanded={sheet === "search"}
          onClick={() => setSheet(sheet === "search" ? "none" : "search")}
          className="ml-0.5 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#B83B67] text-white transition-colors hover:bg-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
        >
          <SearchIcon />
        </button>
      </nav>

      {/* Bottom sheet backdrop & drawer */}
      {sheet !== "none" && (
        <div
          data-nav-chrome
          className="fixed inset-0 z-50 flex items-end bg-[#111111]/35 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={sheet === "menu" ? "Site navigation menu" : "Search and jump"}
          onClick={() => setSheet("none")}
        >
          <div
            className="max-h-[82vh] w-full overflow-y-auto rounded-t-[14px] border-t border-[#111111]/12 bg-white px-5 pt-4 pb-[calc(24px+env(safe-area-inset-bottom))]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#111111]/10 pb-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9C2F55]">
                {sheet === "menu" ? "Navigation" : "Search & jump"}
              </p>
              <button
                type="button"
                onClick={() => setSheet("none")}
                className="min-h-[36px] rounded-[6px] border border-[#111111]/15 px-3 text-xs font-medium text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
              >
                Close
              </button>
            </div>

            {sheet === "menu" ? (
              <div className="space-y-6">
                {menuGroups.map((group) => (
                  <div key={group.title}>
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#666666]">
                      {group.title}
                    </p>
                    <ul className="divide-y divide-[#111111]/10 border-y border-[#111111]/10">
                      {group.links.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            onClick={() => setSheet("none")}
                            className="flex min-h-[46px] items-center justify-between text-[15px] font-medium text-[#111111] active:text-[#9C2F55]"
                          >
                            <span>{l.label}</span>
                            <span aria-hidden="true" className="text-[#666666]">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="flex gap-3 pt-1">
                  <a
                    href={PERSON.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] flex-1 items-center justify-center rounded-[6px] border border-[#111111]/20 text-sm font-medium text-[#111111]"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={PERSON.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] flex-1 items-center justify-center rounded-[6px] border border-[#111111]/20 text-sm font-medium text-[#111111]"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            ) : (
              <div>
                <label htmlFor="v2-mobile-search" className="sr-only">
                  Search sections, case studies, insights, teardowns, and blog posts
                </label>
                <input
                  id="v2-mobile-search"
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to a section, case study, or post..."
                  className="w-full rounded-[6px] border border-[#111111]/20 bg-[#FAF9F7] px-3.5 py-2.5 text-[15px] text-[#111111] placeholder:text-[#666666] focus:border-[#9C2F55] focus:bg-white focus:outline-none [&::-webkit-search-cancel-button]:hidden"
                />
                {filteredItems.length === 0 ? (
                  <p className="py-8 text-center text-sm text-[#666666]">
                    No matches for &ldquo;{query}&rdquo;. Try &ldquo;VWO&rdquo;, &ldquo;search&rdquo;, or &ldquo;teardown&rdquo;.
                  </p>
                ) : (
                  <ul className="mt-4 divide-y divide-[#111111]/10 border-y border-[#111111]/10">
                    {filteredItems.map((item) => (
                      <li key={`${item.group}-${item.href}`}>
                        <Link
                          href={item.href}
                          onClick={() => {
                            setSheet("none");
                            setQuery("");
                          }}
                          className="flex min-h-[48px] items-center justify-between gap-3 py-2.5"
                        >
                          <div className="min-w-0">
                            <span className="block truncate text-[15px] font-medium text-[#111111]">
                              {item.label}
                            </span>
                            <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#666666]">
                              {item.group}
                              {item.note ? ` · ${item.note}` : ""}
                            </span>
                          </div>
                          <span aria-hidden="true" className="shrink-0 text-[#9C2F55]">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
