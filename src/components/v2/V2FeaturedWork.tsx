"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";

type Project = {
  title: string;
  hostname: string;
  video: string;
  link: string;
  description: string;
  stack: string[];
};

const projects: Project[] = [
  {
    title: "Starlink Spectrogram Tool",
    hostname: "starlink-spectrogram-tool.streamlit.app",
    video: "/videos/projects/stralink.webm",
    link: "https://starlink-spectrogram-tool.streamlit.app/",
    description:
      "0-to-1 Python and Streamlit tool built at UW ECE FunLab to match detected Starlink RF captures against orbital predictions, cutting processing from hours to under a minute at 90%+ accuracy.",
    stack: ["Python", "Streamlit", "DBSCAN", "Signal Processing"],
  },
  {
    title: "HBCU Digital Equity",
    hostname: "hbcu-digital-equity-research-projec.vercel.app",
    video: "/videos/projects/HBCU.webm",
    link: "https://hbcu-digital-equity-research-projec.vercel.app/",
    description:
      "Census ACS data platform built for the HBCU Library Alliance mapping broadband access, income, education, and insurance gaps across all 103 member institutions.",
    stack: ["Next.js", "D3.js", "PostgreSQL", "Census ACS"],
  },
  {
    title: "The Great Courtroom (LLM Council)",
    hostname: "council.shreevaidya.com",
    video: "/videos/projects/the-great-courtroom.webm",
    link: "https://council.shreevaidya.com/",
    description:
      "Multi-agent courtroom simulation where competing LLM advocates argue cases with structured timelines and evidence synthesis.",
    stack: ["Next.js", "Multi-Agent LLMs", "TypeScript"],
  },
  {
    title: "OwnerView",
    hostname: "bhagyashree-vaidya.github.io/OwnerView",
    video: "/videos/projects/ownerview.webm",
    link: "https://bhagyashree-vaidya.github.io/OwnerView/",
    description:
      "Storefront operations view unifying order velocity, customer cohorts, and review sentiment for small e-commerce merchants.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Wooshippy",
    hostname: "github.com/Bhagyashree-Vaidya/wooshippy",
    video: "/videos/projects/For-git-wooshippy.webm",
    link: "https://github.com/Bhagyashree-Vaidya/wooshippy",
    description:
      "Cross-border shipping and fulfillment manager for small merchants comparing carrier rates, labels, and dispatch status.",
    stack: ["React", "Express", "MongoDB"],
  },
  {
    title: "Neighborhood Care Exchange",
    hostname: "neighborhood-care-exchange.vercel.app",
    video: "/videos/projects/Neighbourshood-care.webm",
    link: "https://neighborhood-care-exchange.vercel.app/",
    description:
      "Local mutual-aid directory connecting neighbors for errands, tool sharing, and community support requests.",
    stack: ["Vue.js", "Firebase", "Node.js"],
  },
  {
    title: "SpinFlix",
    hostname: "bhagyashree-vaidya.github.io/spinflix",
    video: "/videos/projects/spinflix.webm",
    link: "https://bhagyashree-vaidya.github.io/spinflix/",
    description:
      "Movie discovery interface designed to cut choice overload with quick filtering and direct watch picks.",
    stack: ["React", "Redux", "REST API"],
  },
];

export default function V2FeaturedWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "300px 0px" });
  const activeProject = projects[activeIndex];

  return (
    <section
      id="work"
      aria-labelledby="v2-work-heading"
      className="relative w-full scroll-mt-24 border-t border-[#111111]/12 py-16 md:py-24"
    >
      <div ref={sectionRef} className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9C2F55]">
              02 / Featured builds
            </p>
            <h2
              id="v2-work-heading"
              className="mt-2 font-v2-serif text-4xl leading-[1.06] tracking-[-0.015em] text-[#111111] sm:text-5xl md:text-[3.5rem]"
            >
              Shipped prototypes &amp; data tools.
            </h2>
          </div>
          <p className="font-mono text-xs text-[#666666] tabular-nums">
            {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left video frame: crisp 1px hairline, real hostname, no fake OS dots */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <figure className="overflow-hidden rounded-[10px] border border-[#111111]/12 bg-[#FAF9F7]">
              <figcaption className="flex items-center justify-between gap-4 border-b border-[#111111]/10 bg-white px-4 py-2.5">
                <span className="truncate font-mono text-[11px] uppercase tracking-[0.1em] text-[#111111]">
                  {String(activeIndex + 1).padStart(2, "0")} · {activeProject.title}
                </span>
                <a
                  href={activeProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 truncate font-mono text-[11px] text-[#9C2F55] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55] max-w-[50%]"
                >
                  {activeProject.hostname} ↗
                </a>
              </figcaption>
              <div className="relative aspect-[16/10] w-full bg-[#FAF9F7]">
                <video
                  key={activeProject.video}
                  src={inView ? activeProject.video : undefined}
                  preload="none"
                  aria-label={`Screen recording of ${activeProject.title}`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-contain"
                />
              </div>
            </figure>
          </div>

          {/* Right hairline editorial ledger */}
          <div className="divide-y divide-[#111111]/12 border-y border-[#111111]/12 lg:col-span-5">
            {projects.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={project.title}
                  className={isActive ? "bg-[#FAF9F7] border-l-2 border-l-[#9C2F55] pl-3.5 pr-3" : "px-3"}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-3.5 text-left transition-colors hover:text-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9C2F55]"
                  >
                    <div className="flex min-w-0 items-baseline gap-3">
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? "text-[#9C2F55]" : "text-[#666666]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-display text-[16px] font-medium leading-snug ${
                          isActive ? "text-[#111111]" : "text-[#4A4A4A]"
                        }`}
                      >
                        {project.title}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`shrink-0 font-mono text-xs ${
                        isActive ? "text-[#9C2F55]" : "text-[#666666]"
                      }`}
                    >
                      {isActive ? "−" : "+"}
                    </span>
                  </button>

                  {isActive && (
                    <div className="pb-5 pl-7">
                      <p className="text-sm leading-[1.65] text-[#4A4A4A]">
                        {project.description}
                      </p>
                      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#666666]">
                        {project.stack.join(" · ")}
                      </p>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex min-h-[36px] items-center text-sm font-medium text-[#9C2F55] underline underline-offset-4 hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
                      >
                        Open project ↗
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
