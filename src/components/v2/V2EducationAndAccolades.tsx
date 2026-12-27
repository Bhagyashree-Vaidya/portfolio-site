import Image from "next/image";
import Link from "next/link";

const researchMetrics = [
  { metric: "R² = 0.039", label: "Trust vs. decision quality" },
  { metric: "r = -0.47", label: "Bias-awareness shield" },
  { metric: "-34%", label: "Blind acceptance with validation" },
];

export default function V2EducationAndAccolades() {
  return (
    <section
      id="education"
      aria-labelledby="v2-education-heading"
      className="relative w-full scroll-mt-24 border-t border-[#111111]/12 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="mb-10 md:mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9C2F55]">
            05 / Education, research &amp; grants
          </p>
          <h2
            id="v2-education-heading"
            className="mt-2 font-v2-serif text-4xl leading-[1.06] tracking-[-0.015em] text-[#111111] sm:text-5xl md:text-[3.5rem]"
          >
            Academic grounding &amp; selected work.
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 columns: open academic ledger + research & grant rows */}
          <div className="lg:col-span-7">
            <ul className="divide-y divide-[#111111]/12 border-y border-[#111111]/12">
              <li className="py-6">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-xl font-medium text-[#111111]">
                    University of Washington
                  </h3>
                  <span className="font-mono text-xs text-[#666666] tabular-nums">
                    Sep 2025 – Aug 2026 · GPA 3.84
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#9C2F55]">
                  Master of Science, Information Management (Product &amp; AI Specialization)
                </p>
                <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.65] text-[#4A4A4A]">
                  Graduate work centered on applied AI evaluation, signal data systems, and evidence-led product decisions: building the Starlink spectrogram matching tool at UW ECE FunLab, co-authoring the IMT 570 study on confirmation bias in LLM analytics, and co-founding PAMA through the iSchool Startup Grant.
                </p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#666666]">
                  Product Strategy · A/B Experimentation · AI Governance · Customer Analytics
                </p>
              </li>

              <li className="py-5">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-lg font-medium text-[#111111]">
                    Rashtrasant Tukadoji Maharaj Nagpur University
                  </h3>
                  <span className="font-mono text-xs text-[#666666] tabular-nums">2016</span>
                </div>
                <p className="mt-1 text-sm text-[#4A4A4A]">B.E. Electrical Engineering</p>
              </li>

              <li className="py-5">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-lg font-medium text-[#111111]">
                    Project Management Institute
                  </h3>
                  <span className="font-mono text-xs text-[#666666] tabular-nums">Certified</span>
                </div>
                <p className="mt-1 text-sm text-[#4A4A4A]">Project Management Professional (PMP)</p>
              </li>
            </ul>

            {/* Research & Grants */}
            <div id="achievements" className="mt-12 scroll-mt-24">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
                Selected research &amp; grants
              </p>

              <div className="divide-y divide-[#111111]/12 border-y border-[#111111]/12">
                <article className="py-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9C2F55] tabular-nums">
                    Research paper · Jun 2026
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-medium text-[#111111]">
                    Confirmation Bias in LLM-Based AI Analytics Tools
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#666666]">
                    IMT 570 E · Data Driven Organizational Problem Solving
                  </p>
                  <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.65] text-[#4A4A4A]">
                    Mixed-methods study examining how LLM-based analytics tools reinforce managers&apos; existing beliefs, and how formal source-data validation reduces blind acceptance.
                  </p>

                  {/* Open tabular-nums findings table */}
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full max-w-[540px] border-collapse text-left text-sm">
                      <caption className="sr-only">Key findings from the confirmation bias study</caption>
                      <tbody className="divide-y divide-[#111111]/10 border-y border-[#111111]/10">
                        {researchMetrics.map((row) => (
                          <tr key={row.label}>
                            <th scope="row" className="py-2 pr-4 font-normal text-[#4A4A4A]">
                              {row.label}
                            </th>
                            <td className="py-2 text-right font-mono font-medium text-[#9C2F55] tabular-nums">
                              {row.metric}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                    <Link
                      href="/research/confirmation-bias-ai"
                      className="font-medium text-[#9C2F55] underline underline-offset-4 hover:text-[#111111]"
                    >
                      Read summary →
                    </Link>
                    <a
                      href="/downloads/confirmation-bias-llm-analytics.pdf"
                      download
                      className="font-medium text-[#4A4A4A] underline underline-offset-4 hover:text-[#9C2F55]"
                    >
                      Download PDF (64 pages) ↓
                    </a>
                  </div>
                </article>

                <article className="py-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9C2F55] tabular-nums">
                    Startup grant · Spring 2026 · $500
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-medium text-[#111111]">
                    PAMA: AI-Powered Biography Platform
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#666666]">
                    UW iSchool Startup Grant · Health &amp; Wellness Category
                  </p>
                  <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.65] text-[#4A4A4A]">
                    Co-founded a collaborative biography platform where families share a story page, invite contributors, and let AI organize memories into a cohesive life story. Selected as one of eight funded projects in the Spring 2026 cohort.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                    <Link
                      href="/projects/pama"
                      className="font-medium text-[#9C2F55] underline underline-offset-4 hover:text-[#111111]"
                    >
                      Read project overview →
                    </Link>
                    <a
                      href="https://startup.ischool.uw.edu/grants/#:~:text=Hazarika%20(MSIM%20%E2%80%9926)-,Bhagyashree%20Vaidya,-(INFO%20%E2%80%9926)"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#4A4A4A] underline underline-offset-4 hover:text-[#9C2F55]"
                    >
                      UW iSchool grant listing ↗
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </div>

          {/* Right 5 columns: framed UW photo */}
          <figure className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[10px] border border-[#111111]/12 bg-[#FAF9F7]">
              <Image
                src="/images/education/education-1.jpeg"
                alt="Shree Vaidya celebrating graduation in front of the University of Washington W monument"
                fill
                unoptimized
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#666666]">
              University of Washington · Information School · Class of 2026
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
