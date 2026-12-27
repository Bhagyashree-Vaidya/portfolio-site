const articles = [
  {
    date: "Jul 2026",
    title: "Turning hidden customer data into conversions",
    href: "https://receivablesinfo.com/2026/07/28/dark-data-goldmine-debt-collection-operations-ai/",
  },
  {
    date: "Aug 2026",
    title: "The governance problem in AI agents",
    href: "https://receivablesinfo.com/2026/08/19/ai-governance-debt-collection-multi-agent-compliance/",
  },
  {
    date: "Aug 2026",
    title: "From dark data to organizational intelligence",
    href: "https://receivablesinfo.com/2026/08/19/building-organizational-intelligence-dark-data-debt-collection/",
  },
];

export default function V2PressStrip() {
  return (
    <section
      aria-label="Published writing on Receivables Info"
      className="relative w-full border-y border-[#111111]/12 bg-[#FAF9F7] py-6"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
            Published writing
          </p>
          <p className="mt-1 font-display text-sm font-medium text-[#111111]">
            Receivables Info · 3 articles
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#111111]/12 lg:col-span-9">
          {articles.map((article, idx) => (
            <li
              key={article.href}
              className={idx === 0 ? "md:pr-6" : idx === 1 ? "md:px-6" : "md:pl-6"}
            >
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
              >
                <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#9C2F55] tabular-nums">
                  Article · {article.date}
                </span>
                <span className="mt-1 block text-sm font-medium leading-snug text-[#111111] underline-offset-4 group-hover:text-[#9C2F55] group-hover:underline">
                  {article.title} <span aria-hidden="true">↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
