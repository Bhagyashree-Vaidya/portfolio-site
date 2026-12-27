"use client";

import { useState } from "react";

type Recommendation = {
  shortName: string;
  name: string;
  title: string;
  relationship: string;
  date: string;
  text: string;
  snapshot: string;
  truncateAfter?: number;
};

// Verbatim LinkedIn recommendations preserved from src/components/Evidence.tsx.
const recommendations: Recommendation[] = [
  {
    shortName: "Tracie D. Hall",
    name: "Tracie D. Hall",
    title: "Executive Director | Strategist | Advocate TIME100 Awardee",
    relationship: "Tracie D. was Bhagyashree's mentor",
    date: "May 18, 2026",
    text: `I highly recommend Shree for her exceptional ability to connect technical innovation with mission-driven impact. She played a critical role in building a platform for the Alliance that pulls real Census ACS data for all 103 member schools and transforms it into accessible, community-level visualizations of broadband access, income disparities, educational attainment, and insurance gaps. What impressed me most was not only her technical expertise in data pipelines, mapping, and visualization, but her ability to align those skills thoughtfully with the equity-centered goals of the project. Shree approaches complex challenges with both analytical rigor and a deep understanding of how data can be used to illuminate disparities, strengthen decision-making, and support communities. She brings an uncommon combination of technical sophistication, creativity, speed in execution, and purpose-driven leadership to her work. She would be an asset to any organization.`,
    snapshot: "/images/recommendations/tracie.png",
  },
  {
    shortName: "Jesse Chiu",
    name: "Jesse Chiu",
    title: "PhD student @ECE, UW",
    relationship: "Jesse worked with Bhagyashree on the same team",
    date: "June 13, 2026",
    text: `I worked with Bhagyashree on the Starlink spectrogram processing project. She contributed to the satellite track detection pipeline and related analysis tools. The project involved several technical challenges, and she worked on improving different parts of the workflow. For example, when the original detector produced fragmented detections on real-world captures, she explored approaches such as curve fitting, fragment merging, and matching refinements to improve detection quality.`,
    snapshot: "/images/recommendations/jesse.png",
  },
  {
    shortName: "Robyn Bodmann",
    name: "Robyn Bodmann",
    title: "Digital & Graphic Design",
    relationship: "Robyn was Bhagyashree's client",
    date: "September 30, 2023",
    text: `Bhagyashree is very passionate and has a great vision for her work. While working on a web project together, I learned that she can get any complex functionality request done. She makes sure all the deadlines are met, and is always available for meetings and discussions. I like the fact that she has the ability to follow creative direction while using her basic knowledge of UX principles, thus further adding to the user journey experience. She's a great listener. She makes sure that whatever project she is working on meets its highest possible standards. What a pleasure it was to work with her. I recommend her to anyone who needs website assistance.`,
    snapshot: "/images/recommendations/robyn.png",
  },
  {
    shortName: "Jason Paradise",
    name: "Jason Paradise",
    title: "Co-Founder & CRO at Athos AI | Unity Senior Health",
    relationship: "Jason was Bhagyashree's client",
    date: "April 7, 2022",
    text: `Efficient is the what comes to mind when I think about Bhagyashree !!! I have worked with many web developers, when it comes to e-commerce, LMS, trading membership sites and web apps, Bhagyashree is one of the most reliable. We've worked together for many projects and aside from her skills, what I appreciate most is how responsive she is - when it's late in her time zone or a weekend and I need some urgent support or updates, Bhagyashree will usually be available to assist. If you are looking for a proficient and trustworthy remote web dev you I highly recommend her.`,
    snapshot: "/images/recommendations/jason.png",
  },
  {
    shortName: "Christopher Gulizia",
    name: "Christopher Gulizia",
    title: "Project Manager | CAPM, Strategy",
    relationship: "Christopher managed Bhagyashree directly",
    date: "April 5, 2022",
    text: `Bhagyashree's work goes above and beyond our expectations. When we hired her to help with our website development, she provided insights that helped us make clear decisions for our company's new look in server infrastructure. In the past 2 years, she has shown an incredible level of hard work and dedication. She can deal with conflicting priorities in high-pressure situations.`,
    snapshot: "/images/recommendations/christopher.png",
  },
  {
    shortName: "Joe George",
    name: "Joe George",
    title: "Founder Of WP Tech Care – 24/7 WordPress Support & Design",
    relationship: "Joe was Bhagyashree's client",
    date: "April 17, 2020",
    truncateAfter: 2, // Show first 2 paragraphs of 4-paragraph letter before toggle
    text: `I highly recommend Bhagyashree for her professionalism, quality of work, and meeting task deadlines as they come due. I hired her for customizing my Wordpress website, specifically Ninja Forms. I needed her to customize the styling of my forms using some html and css code. Ninja Forms isn't user-friendly. Even with their paid CSS extension, I wasn't able to edit the forms to my liking because there are some severe limitations on how much you can edit. Ninja Forms specifically told me the styling modifications cannot extend beyond the plugins limitations. To make matters worse, another big downside was any custom changes you make can break the responsiveness especially on mobile devices.

Given these insurmountable challenges, it was very cumbersome to figure it out a way to add my custom styling changes while keeping mobile responsiveness intact.

Even with her extensive background in coding and Wordpress, Bhagyashree was not used to seeing this type of setup in her usual line of business. Such a simple task of editing the formatting, look, and feel of the forms actually took a lot of time and creativity. Bhagyashree really had to think outside of the box to make this work; thankfully, she did and I found her at the nick of time!!! She was God-sent without a doubt!

I can wholeheartedly vouch for Bhagyashree 100 percent. She defied the odds and turned the tables upside down. She completed the project on time, edited all the Ninja Forms to my liking with the right custom html and css codes, and made sure all forms were responsive across all devices.`,
    snapshot: "/images/recommendations/joe-george.png",
  },
];

export default function V2Recommendations() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const rec = recommendations[currentIndex];
  const paragraphs = rec.text.split("\n\n");
  const canTruncate = Boolean(rec.truncateAfter && paragraphs.length > rec.truncateAfter);
  const displayedParagraphs =
    canTruncate && !expanded ? paragraphs.slice(0, rec.truncateAfter) : paragraphs;

  const selectIndex = (idx: number) => {
    setCurrentIndex(idx);
    setExpanded(false);
  };

  const prev = () => selectIndex((currentIndex - 1 + recommendations.length) % recommendations.length);
  const next = () => selectIndex((currentIndex + 1) % recommendations.length);

  return (
    <section
      id="evidence"
      aria-labelledby="v2-evidence-heading"
      className="relative w-full scroll-mt-24 border-t border-[#111111]/12 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9C2F55]">
              06 / Recommendations
            </p>
            <h2
              id="v2-evidence-heading"
              className="mt-2 font-v2-serif text-4xl leading-[1.06] tracking-[-0.015em] text-[#111111] sm:text-5xl md:text-[3.5rem]"
            >
              In their own words.
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous recommendation"
              className="flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#111111]/20 bg-white text-[#111111] transition-colors hover:border-[#9C2F55] hover:text-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
            >
              ←
            </button>
            <span className="min-w-[48px] text-center font-mono text-xs text-[#666666] tabular-nums">
              {String(currentIndex + 1).padStart(2, "0")} / {String(recommendations.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label="Next recommendation"
              className="flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#111111]/20 bg-white text-[#111111] transition-colors hover:border-[#9C2F55] hover:text-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
            >
              →
            </button>
          </div>
        </div>

        {/* Person selector tabs */}
        <nav
          aria-label="Select recommendation"
          className="mb-8 flex overflow-x-auto border-b border-[#111111]/12"
        >
          <div className="flex min-w-max gap-1">
            {recommendations.map((item, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => selectIndex(idx)}
                  className={`min-h-[44px] whitespace-nowrap border-b-2 px-3.5 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9C2F55] ${
                    isActive
                      ? "border-[#9C2F55] font-medium text-[#111111]"
                      : "border-transparent text-[#666666] hover:border-[#111111]/20 hover:text-[#111111]"
                  }`}
                >
                  {item.shortName}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Verbatim quote + screenshot proof */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <blockquote className="lg:col-span-7">
            <div className="space-y-4 font-sans text-[16px] leading-[1.7] text-[#111111] sm:text-[17px]">
              {displayedParagraphs.map((para, i) => (
                <p key={i}>
                  {i === 0 && (
                    <span aria-hidden="true" className="mr-1 font-v2-serif text-3xl leading-none text-[#9C2F55]">
                      &ldquo;
                    </span>
                  )}
                  {para}
                  {i === displayedParagraphs.length - 1 && !canTruncate && (
                    <span aria-hidden="true" className="ml-0.5 font-v2-serif text-3xl leading-none text-[#9C2F55]">
                      &rdquo;
                    </span>
                  )}
                  {i === displayedParagraphs.length - 1 && canTruncate && expanded && (
                    <span aria-hidden="true" className="ml-0.5 font-v2-serif text-3xl leading-none text-[#9C2F55]">
                      &rdquo;
                    </span>
                  )}
                </p>
              ))}
            </div>

            {canTruncate && (
              <button
                type="button"
                onClick={() => setExpanded((prevVal) => !prevVal)}
                className="mt-4 text-sm font-medium text-[#9C2F55] underline underline-offset-4 hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
              >
                {expanded ? "Show less" : "Read full letter"}
              </button>
            )}

            <footer className="mt-8 border-t border-[#111111]/12 pt-5">
              <p className="font-display text-lg font-medium text-[#111111]">{rec.name}</p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#9C2F55]">
                {rec.title}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#666666] tabular-nums">
                {rec.relationship} · {rec.date}
              </p>
            </footer>
          </blockquote>

          <figure className="lg:col-span-5">
            <div className="overflow-hidden rounded-[10px] border border-[#111111]/12 bg-[#FAF9F7] p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={rec.snapshot}
                alt={`LinkedIn recommendation screenshot from ${rec.name}`}
                loading="lazy"
                className="h-auto w-full rounded-[6px] object-contain object-top"
              />
            </div>
            <figcaption className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#666666]">
              Verified LinkedIn screenshot
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
