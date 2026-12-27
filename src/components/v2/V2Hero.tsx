"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PERSON, mailto } from "@/lib/site";

const proofMetrics = [
  { value: "8+ yrs", label: "Product management" },
  { value: "15K–20K", label: "Weekly AI agent actions (VWO)" },
  { value: "-61%", label: "Critical agent error rate" },
  { value: "-32%", label: "Medicare plan drop-off" },
];

export default function V2Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 36]);

  return (
    <section
      ref={sectionRef}
      id="identity"
      aria-labelledby="v2-hero-heading"
      className="relative w-full overflow-x-clip bg-white pt-22 pb-12 sm:pt-28 md:pt-36 md:pb-20"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-end gap-8 px-5 sm:gap-10 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left editorial column */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 lg:pb-4"
        >
          <p className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666] sm:mb-5 sm:text-xs">
            Bhagyashree (Shree) Vaidya · Senior Product Manager, AI &amp; Search · Open to relocation
          </p>

          <h1
            id="v2-hero-heading"
            className="font-v2-serif text-[2.65rem] leading-[1.03] tracking-[-0.02em] text-[#111111] sm:text-6xl lg:text-[4.75rem]"
          >
            I move customer intent into{" "}
            <em className="font-normal italic text-[#9C2F55]">purchase decisions.</em>
          </h1>

          <div className="mt-5 max-w-[60ch] space-y-3 font-sans text-[15px] leading-[1.6] text-[#4A4A4A] sm:mt-7 sm:space-y-4 sm:text-[17px] sm:leading-[1.65]">
            <p>
              I&apos;m a Senior Product Manager with 8+ years shipping search, ranking, personalization, and agentic AI across e-commerce, cross-border logistics, Medicare insurance, and B2B SaaS. At VWO, I owned Wingz, a production AI agent automating 15K to 20K A/B test configuration actions a week.
            </p>
            <p>
              Before writing a roadmap, I ask one question: is this actually the problem worth solving? I work with customers, engineers, and business leaders to separate feature requests from measurable commercial outcomes. M.S. in Information Management (UW &apos;26), PMP.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
            <a
              href={mailto("Hello from shreevaidya.com")}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[#B83B67] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
            >
              Email Shree
            </a>
            <a
              href="#resume"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] border border-[#111111]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
            >
              View experience
            </a>
            {PERSON.resumePdf && (
              <a
                href={PERSON.resumePdf}
                download
                className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-[#9C2F55] underline underline-offset-4 transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
              >
                Download résumé (PDF) ↓
              </a>
            )}
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#111111]/12 pt-6 sm:grid-cols-4">
            {proofMetrics.map((m) => (
              <div key={m.label}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-v2-serif text-[2rem] leading-none tracking-[-0.015em] text-[#111111] tabular-nums sm:text-[2.25rem]">
                  {m.value}
                </dd>
                <dd className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#666666]">
                  {m.label}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Right portrait column */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto min-h-[380px] w-full max-w-[480px] sm:min-h-[460px] md:min-h-[540px] lg:col-span-5 lg:mx-0 lg:min-h-[600px] lg:max-w-none"
        >
          <motion.div
            className="absolute inset-0 will-change-transform"
            style={{ y: portraitY }}
          >
            <Image
              src="/images/manager.webp"
              alt="Shree Vaidya, Product Manager, with a speech bubble that reads: I hate seeing customers settle for the wrong product simply because we made the right one too hard to find."
              fill
              priority
              unoptimized
              sizes="(min-width: 1024px) 42vw, (min-width: 640px) 480px, 92vw"
              className="object-contain object-bottom lg:object-right-bottom"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
