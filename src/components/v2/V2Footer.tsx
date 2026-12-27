import Link from "next/link";
import { PERSON, mailto } from "@/lib/site";

const linkCls =
  "inline-block py-0.5 text-sm text-[#4A4A4A] underline-offset-4 transition-colors hover:text-[#9C2F55] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]";

export default function V2Footer() {
  return (
    <footer id="contact" className="relative w-full scroll-mt-24 pt-12 md:pt-16">
      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="relative z-10 rounded-[10px] border border-[#111111]/15 bg-white p-6 shadow-[0_16px_40px_rgba(17,17,17,0.08)] sm:p-9 md:pb-24">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9C2F55]">
                Contact
              </p>
              <h2 className="mt-2 font-v2-serif text-4xl leading-[1.06] tracking-[-0.015em] text-[#111111] sm:text-5xl">
                Get in touch.
              </h2>
              <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.65] text-[#4A4A4A]">
                Open to Senior PM, AI PM and Technical PM roles in search, personalization and e-commerce. On-site, hybrid or remote, and open to relocation.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                <li>
                  <a
                    href={mailto("Hello from shreevaidya.com")}
                    className="inline-flex min-h-[44px] items-center rounded-[6px] bg-[#B83B67] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
                  >
                    Email me
                  </a>
                </li>
                <li>
                  <a
                    href={PERSON.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-[6px] border border-[#111111]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={PERSON.resumePdf ?? mailto("Résumé request from shreevaidya.com")}
                    className="inline-flex min-h-[44px] items-center rounded-[6px] border border-[#111111]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
                  >
                    Résumé (PDF)
                  </a>
                </li>
                <li>
                  <a
                    href={PERSON.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-[6px] border border-[#111111]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
              <p className="mt-4 font-mono text-xs text-[#666666]">{PERSON.email}</p>
            </div>

            <nav aria-label="Site directory" className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:col-span-6 lg:pt-2">
              <div>
                <p className="mb-2.5 border-b border-[#111111]/12 pb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
                  Work
                </p>
                <ul className="space-y-1">
                  <li><Link href="/v2#resume" className={linkCls}>Experience</Link></li>
                  <li><Link href="/v2#teardowns" className={linkCls}>Teardown decks</Link></li>
                  <li><Link href="/case-studies" className={linkCls}>Case studies</Link></li>
                  <li><Link href="/resume" className={linkCls}>Résumé (text)</Link></li>
                  <li><Link href="/projects/pama" className={linkCls}>PAMA project</Link></li>
                </ul>
              </div>
              <div>
                <p className="mb-2.5 border-b border-[#111111]/12 pb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
                  Expertise
                </p>
                <ul className="space-y-1">
                  <li><Link href="/expertise" className={linkCls}>All expertise</Link></li>
                  <li><Link href="/expertise/ai-product-management" className={linkCls}>AI product</Link></li>
                  <li><Link href="/expertise/search-product-management" className={linkCls}>Search</Link></li>
                  <li><Link href="/expertise/ecommerce-omnichannel-product-management" className={linkCls}>E-commerce</Link></li>
                </ul>
              </div>
              <div>
                <p className="mb-2.5 border-b border-[#111111]/12 pb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#666666]">
                  Writing
                </p>
                <ul className="space-y-1">
                  <li><Link href="/insights" className={linkCls}>Insights</Link></li>
                  <li><Link href="/blog" className={linkCls}>Blog</Link></li>
                  <li><Link href="/teardowns" className={linkCls}>Teardowns</Link></li>
                  <li><Link href="/research/confirmation-bias-ai" className={linkCls}>Research</Link></li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
