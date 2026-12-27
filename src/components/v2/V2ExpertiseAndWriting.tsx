import Link from "next/link";
import { CASE_STUDIES, EXPERTISE, INSIGHTS, docPath } from "@/content/registry";
import { postPath, publishedPosts } from "@/content/blog";

const fmtDate = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

export default function V2ExpertiseAndWriting() {
  const latestPosts = publishedPosts().slice(0, 4);

  return (
    <section
      id="expertise"
      aria-labelledby="v2-expertise-heading"
      className="relative w-full scroll-mt-24 border-t border-[#111111]/12 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        {/* Top 12-column editorial ledger for practice areas */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9C2F55]">
              04 / Practice areas
            </p>
            <h2
              id="v2-expertise-heading"
              className="mt-2 font-v2-serif text-4xl leading-[1.06] tracking-[-0.015em] text-[#111111] sm:text-5xl"
            >
              What I work on.
            </h2>
            <p className="mt-3 max-w-[36ch] text-[15px] leading-[1.65] text-[#4A4A4A]">
              Three disciplines where I combine product strategy, experimentation, and production engineering.
            </p>
          </div>

          <ul className="divide-y divide-[#111111]/12 border-y border-[#111111]/12 lg:col-span-8">
            {EXPERTISE.map((d, idx) => (
              <li key={d.slug}>
                <Link
                  href={docPath(d)}
                  className="group grid grid-cols-1 gap-2 py-6 transition-colors sm:grid-cols-[44px_1fr_auto] sm:items-baseline sm:gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
                >
                  <span className="font-mono text-[11px] text-[#9C2F55] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium tracking-tight text-[#111111] group-hover:text-[#9C2F55]">
                      {d.title}
                    </h3>
                    <p className="mt-1.5 max-w-[60ch] text-sm leading-[1.65] text-[#4A4A4A]">
                      {d.description}
                    </p>
                  </div>
                  <span aria-hidden="true" className="font-mono text-sm text-[#666666] group-hover:text-[#9C2F55]">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom 3-column hairline index */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#111111]/12 pt-10 lg:grid-cols-3">
          <div>
            <div className="flex items-baseline justify-between border-b border-[#111111]/12 pb-2.5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
                Employer case studies
              </h3>
              <Link href="/case-studies" className="text-xs font-medium text-[#9C2F55] hover:underline">
                View all →
              </Link>
            </div>
            <ul className="mt-3 divide-y divide-[#111111]/10">
              {CASE_STUDIES.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={docPath(d)}
                    className="block py-2.5 text-[15px] leading-snug text-[#111111] underline-offset-4 hover:text-[#9C2F55] hover:underline"
                  >
                    {d.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-baseline justify-between border-b border-[#111111]/12 pb-2.5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
                PM guides &amp; research
              </h3>
              <Link href="/insights" className="text-xs font-medium text-[#9C2F55] hover:underline">
                View all →
              </Link>
            </div>
            <ul className="mt-3 divide-y divide-[#111111]/10">
              {INSIGHTS.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={docPath(d)}
                    className="block py-2.5 text-[15px] leading-snug text-[#111111] underline-offset-4 hover:text-[#9C2F55] hover:underline"
                  >
                    {d.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/research/confirmation-bias-ai"
                  className="block py-2.5 text-[15px] leading-snug text-[#111111] underline-offset-4 hover:text-[#9C2F55] hover:underline"
                >
                  Research: Confirmation bias in LLM-based AI analytics tools
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="flex items-baseline justify-between border-b border-[#111111]/12 pb-2.5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
                Recent blog posts
              </h3>
              <Link href="/blog" className="text-xs font-medium text-[#9C2F55] hover:underline">
                All posts →
              </Link>
            </div>
            <ul className="mt-3 divide-y divide-[#111111]/10">
              {latestPosts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={postPath(p)}
                    className="group block py-2.5"
                  >
                    <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#666666] tabular-nums">
                      {fmtDate(p.date)}
                    </span>
                    <span className="mt-0.5 block text-[15px] leading-snug text-[#111111] underline-offset-4 group-hover:text-[#9C2F55] group-hover:underline">
                      {p.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
