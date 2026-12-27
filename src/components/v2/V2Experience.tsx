"use client";

import { useState } from "react";
import Link from "next/link";
import { PERSON, mailto } from "@/lib/site";

type Role = {
  id: string;
  company: string;
  shortCompany: string;
  role: string;
  period: string;
  location: string;
  type: string;
  bio: string;
  metrics: { value: string; label: string }[];
  highlights: string[];
};

// Ordered chronologically (matching v1), with VWO (Wingify) pre-selected.
const roles: Role[] = [
  {
    id: "uw-funlab",
    company: "University of Washington, ECE FunLab",
    shortCompany: "UW ECE FunLab",
    role: "Graduate Product Developer, Satellite Signal Research",
    period: "Mar 2026 – Jun 2026",
    location: "On-site",
    type: "Research",
    bio: "Research lab that captures Starlink satellite signals. I built the data product that turns raw captures into labeled satellite tracks.",
    metrics: [
      { value: "< 1 min", label: "Signal pass processing" },
      { value: "90%+", label: "Detection accuracy" },
      { value: "0 to 1", label: "Research data product" },
    ],
    highlights: [
      "Built a 0-to-1 Python and Streamlit data product that compares detected satellite signals against predictive orbital models, cutting processing from hours to under a minute for daily research use.",
      "Reached 90%+ detection accuracy using DBSCAN clustering and Hungarian-algorithm matching, and added precision and recall views with error analysis so researchers could see where each detection was right or wrong.",
      "Designed the full interface for inspecting signal captures, Doppler tracks, detections, and predicted satellite passes, defining the information architecture, visual hierarchy, typography, color, status indicators, error states, and data-display conventions for dense workflows.",
      "Designed the signal-processing workflow that turns high-volume captures into dashboards where researchers compare multiple signals without losing context.",
    ],
  },
  {
    id: "vwo",
    company: "VWO (Wingify)",
    shortCompany: "VWO (Wingify)",
    role: "Senior Product Manager, AI Agents",
    period: "Mar 2024 – Sep 2025",
    location: "India · Remote",
    type: "Full-time",
    bio: "B2B experimentation platform used by 3,000+ brands. I led search, A/B testing, human evaluation and AI experimentation products, and owned Wingz, VWO's agentic AI product.",
    metrics: [
      { value: "15K–20K", label: "Automated actions / week" },
      { value: "-61%", label: "Critical agent errors" },
      { value: "< 1 min", label: "600-pair eval review" },
    ],
    highlights: [
      "Owned Wingz end to end, a production LLM-powered A/B testing agent that removed manual control-page design and automated 15K to 20K test configuration actions per week for 40 to 50 enterprise accounts.",
      "Drove the Wingz autonomous experimentation roadmap, aligning stakeholders on a phased launch that combined confidence-based automation with human-in-the-loop workflows.",
      "Reduced critical agent errors by more than 61% in two months by introducing risk-based validation gates for audience targeting, statistical accuracy, recommendation quality, and visual integrity, with automated checks and human review for high-risk actions.",
      "Built the AI evaluation framework with subject-matter experts, including a 600-pair golden set, cutting evaluation review time from 1 to 2 days to under a minute.",
      "Improved search and experiment-recommendation relevance with hybrid retrieval, LambdaMART ranking trained on LTR data built from human-labeled judgments, and cross-encoder reranking that selects the top 5 of 50 candidates; raised NDCG@5, reduced popularity and position bias, and improved groundedness 9% against human-labeled business-goal and user-intent benchmarks.",
      "Shipped AI-generated summaries above search results that answer \"what has worked for brands like mine,\" used by 18% of searchers, with a 4.2% checkout conversion lift reported across 50+ experiments.",
      "Managed implementation for 65+ enterprise clients automating experimentation and scaling data tracking on VWO.",
      "Owned a data-duplication risk project end to end, partnering with client data engineering leaders to connect VWO Warehouse Native directly to their Snowflake and BigQuery pipelines and aligning 200+ growth metrics across siloed teams.",
      "Led the technical migration of a Tier-1 retail client from legacy internal tools to VWO across 12 global engineering teams, accelerating feature launch times by 40%.",
      "Built server-side SDK wrappers, automated feature-flag cleanup scripts, and custom setup guides that cut customer page-load latency by 85 ms and reduced post-launch bugs by 30%, shortening time to value.",
      "Raised trial activation 16% by specifying an in-app checklist and a 5-email onboarding sequence after SQL analysis showed 58% of trial users never launched a test.",
      "Delivered a new attribution report that led marketing to move 18% of paid spend off branded search, cutting cost per sales-qualified opportunity by 15%.",
      "Wrote reporting requirements for Tableau dashboards and ran UAT with marketing, saving the growth team 4 to 5 hours per week.",
      "Trained client CSMs and VWO marketing in 4 sessions, backed by a user guide, on reading attribution reports and Bayesian test results.",
      "Restructured product content and entity formatting for LLM retrieval, associated with a 44% increase in brand recommendations across ChatGPT and Perplexity.",
      "Designed JSON-LD and Q&A schema that defined software features for AI answer engines, associated with a 31% lift in high-intent free-trial sign-ups from AI search.",
      "Translated AI-discovery data into prioritized Jira tickets for developers.",
    ],
  },
  {
    id: "unity",
    company: "Unity Senior Health",
    shortCompany: "Unity Senior Health",
    role: "Technical Member, Product (Contract)",
    period: "Sep 2023 – Mar 2024",
    location: "USA · Remote",
    type: "Contract",
    bio: "Medicare Advantage plan shopping and enrollment through the 2024 Annual Enrollment Period.",
    metrics: [
      { value: "-32%", label: "Plan-selection drop-off" },
      { value: "$210 → $172", label: "Acquisition cost" },
      { value: "99.2%", label: "Intake accuracy" },
    ],
    highlights: [
      "Owned the consumer Medicare plan discovery and enrollment journey, including plan recommendations, personalized questionnaires, funnel analytics, and compliance.",
      "Cut plan-selection drop-off 32% and acquisition cost from $210 to $172 per enrollment by finding friction through 50+ customer interviews and Mixpanel funnel analysis, then redesigning plan recommendations, questionnaires, and the plan-selection experience.",
      "Reduced the plans a customer had to compare from 12 to 4 with a personalized ranking framework based on monthly premium, in-network doctors, and prescription drug coverage.",
      "Validated the redesign through 4 A/B tests on questionnaire length, recommendation order, and results-page layout before rolling out the best-performing version.",
      "Defined as-is and to-be workflows and end-to-end functional specifications for AI-assisted Medicare enrollment intake.",
      "Partnered with the engineering lead to redesign the enrollment workflow using LLM extraction, deterministic rules engines, and human-in-the-loop controls, reducing policy issuing time 35% at 99.2% enrollment accuracy.",
      "Created a quality-control, UAT, and governance framework for an AI chatbot that defined when the LLM could resolve customer requests alone and when a human should step in, reducing customer escalation tickets 11%.",
      "Documented service-area, provider-network, and drug-formulary business rules in the BRD with product, engineering, and plan operations, and reconciled 20K sample quotes in SQL; quoted-to-enrolled plan agreement rose 15%.",
      "Documented HIPAA-compliant data integration workflows, including PHI tokenization and de-identification rules, supporting secure processing of 25,000+ monthly enrollment requests with zero privacy findings.",
      "Wrote 40 test cases from CMS, HIPAA, and TCPA rules and led UAT with 6 agents across 12 pilot states.",
      "Owned technical configuration, API integrations, and rollout of the plan-selection and digital enrollment engine across 8 regional markets, accelerating member onboarding 22%.",
      "Implemented automated validation workflows that removed data-entry errors, supporting a 100% CMS compliance rating for AEP across 120,000+ applications.",
    ],
  },
  {
    id: "stallion",
    company: "Stallion Express",
    shortCompany: "Stallion Express",
    role: "Product Manager",
    period: "Apr 2020 – Sep 2023",
    location: "Mississauga, Ontario, Canada",
    type: "Full-time",
    bio: "Shipping platform for e-commerce merchants. I worked on search, ranking, pricing and omnichannel fulfillment so merchants could find affordable shipping options.",
    metrics: [
      { value: "-14%", label: "Checkout abandonment" },
      { value: "58%", label: "Top-ranked carrier pick" },
      { value: "+22%", label: "First-shipment activation" },
    ],
    highlights: [
      "Cut checkout abandonment 14% by launching multi-carrier rate comparison that showed delivery times, prices, and savings of 70%+ side by side.",
      "Introduced a best-value default ranking that balanced shipping cost, delivery speed, and service reliability, raising selection of the top-ranked carrier to 58%.",
      "Added faceted filters for delivery speed, tracking availability, and carrier preference, reaching 24% adoption.",
      "Launched Shipping Assist, a new vertical: after seeing merchants ship in unsuitable packaging, made packaging supplies available at Drop & Go locations across Canada and managed the packaging-supplies catalog.",
      "Lifted first-shipment activation 22% with location-based personalization that matched new merchants to nearby drop-off hubs and available carrier services during onboarding.",
      "Expanded the Drop & Go network to 10+ locations in Montreal, Vancouver, and Surrey on reusable pricing infrastructure covering 32 shipping zones.",
      "Diagnosed and fixed crawlability and indexation issues across multi-site WordPress and WooCommerce storefronts using Stallion Express shipping integrations, using Google Search Console and Ahrefs to remove orphan pages, redirect loops, broken links, and 404 errors, recovering organic visibility in Canadian and US cross-border markets.",
    ],
  },
  {
    id: "brandingarc",
    company: "BrandingArc",
    shortCompany: "BrandingArc",
    role: "Product Manager (May 2018 – Apr 2020); Associate Product Manager (Aug 2016 – May 2018)",
    period: "Aug 2016 – Apr 2020",
    location: "USA",
    type: "Full-time",
    bio: "Self-service AWS infrastructure platform (PaaS) for enterprise cloud teams.",
    metrics: [
      { value: "20x", label: "Customer growth" },
      { value: "-95%+", label: "Provisioning time" },
      { value: "+115%", label: "Conversion-intent traffic" },
    ],
    highlights: [
      "Grew adoption 20x, from 5 design partners to about 100 customers, by prioritizing the roadmap from customer interviews, usage data, competitive analysis, and product KPIs, and by tracking webinar, content, and partner-referral campaigns against trial starts and deployments.",
      "Cut provisioning time more than 95%, from 6 to 8 hours to 15 to 20 minutes, after onboarding funnel analysis showed resource naming and validation errors caused most failed first deployments; specified real-time pre-deployment validation.",
      "Scoped the MVP to 4 service types covering about 80% of customer demand using deployment and utilization data.",
      "Set up HubSpot lead scoring, nurture tracks, and GDPR consent capture (double opt-in and consent logging for EU prospects) in the first month of the role, as GDPR enforcement began in May 2018.",
      "Generated $10K in monthly revenue from 50K+ monthly sessions with a rewards and cashback program that converted 4% of active users at 20% retention and $1.20 CAC.",
      "Reduced cost per incremental purchase 18% for retail advertisers by building high-intent audiences from first-party shopping data and validating lift with a randomized holdout.",
      "Optimized multi-site WordPress architectures with custom schema markup, structured data, and XML sitemap and crawl-efficiency fixes, increasing organic search visibility.",
      "Improved Core Web Vitals 35% by streamlining heavy page builders, caching layers, and database overhead.",
      "Revamped legacy content strategy and metadata with Yoast and RankMath, guided by GA4 and Google Search Console data, driving a 115% increase in conversion-intent organic traffic.",
      "Tuned type size, weight, line height, and contrast for each of 8 font pairings, then locked readable minimums into theme options so customization could not break legibility.",
      "Built GA4 and Google Search Console reporting dashboards for WordPress clients and presented the results to client leadership, contributing to a 28% increase in client retention.",
    ],
  },
];

const DEFAULT_VISIBLE = 6;

export default function V2Experience() {
  const [selectedIndex, setSelectedIndex] = useState(1); // VWO (Wingify)
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(null);

  const activeRole = roles[selectedIndex];
  const isExpanded = expandedRoleId === activeRole.id;
  const visibleHighlights = isExpanded
    ? activeRole.highlights
    : activeRole.highlights.slice(0, DEFAULT_VISIBLE);
  const hiddenCount = activeRole.highlights.length - DEFAULT_VISIBLE;

  return (
    <section
      id="resume"
      aria-labelledby="v2-experience-heading"
      className="relative w-full scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9C2F55]">
              01 / Experience
            </p>
            <h2
              id="v2-experience-heading"
              className="mt-2 font-v2-serif text-4xl leading-[1.06] tracking-[-0.015em] text-[#111111] sm:text-5xl md:text-[3.5rem]"
            >
              Career &amp; measurable outcomes.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <Link
              href="/resume"
              className="font-medium text-[#4A4A4A] underline underline-offset-4 transition-colors hover:text-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
            >
              Full text résumé →
            </Link>
            <a
              href={PERSON.resumePdf ?? mailto("Résumé request from shreevaidya.com")}
              {...(PERSON.resumePdf ? { download: true } : {})}
              className="inline-flex min-h-[40px] items-center rounded-[6px] border border-[#111111]/20 bg-white px-4 py-2 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
            >
              {PERSON.resumePdf ? "Download PDF ↓" : "Request résumé"}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left selector rail */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <div
              role="tablist"
              aria-label="Career roles"
              className="divide-y divide-[#111111]/12 border-y border-[#111111]/12"
            >
              {roles.map((r, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={r.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedIndex(idx);
                      setExpandedRoleId(null);
                    }}
                    className={`flex min-h-[64px] w-full items-start gap-3.5 px-3 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9C2F55] ${
                      isActive
                        ? "border-l-2 border-l-[#9C2F55] bg-[#FAF9F7] pl-[10px]"
                        : "hover:bg-[#FAF9F7]/60"
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-mono text-[11px] tabular-nums ${
                        isActive ? "text-[#9C2F55]" : "text-[#666666]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span
                        className={`block font-display text-[15px] font-medium leading-snug ${
                          isActive ? "text-[#111111]" : "text-[#4A4A4A]"
                        }`}
                      >
                        {r.shortCompany}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-[#666666]">
                        {r.period}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 font-mono text-[11px] text-[#666666]">
              Senior PM · M.S. Information Management, UW &apos;26 · PMP
            </p>
          </div>

          {/* Right detail panel (natural document flow, zero nested scroll trap) */}
          <article
            role="tabpanel"
            aria-label={activeRole.company}
            className="lg:col-span-8"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9C2F55]">
                {activeRole.company}
              </p>
              <p className="font-mono text-xs text-[#666666] tabular-nums">
                {activeRole.period} · {activeRole.location} · {activeRole.type}
              </p>
            </div>

            <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-[#111111] sm:text-[1.75rem]">
              {activeRole.role}
            </h3>

            <p className="mt-3 max-w-[64ch] text-[15px] leading-[1.65] text-[#4A4A4A]">
              {activeRole.bio}
            </p>

            {/* Open tabular metrics strip */}
            <dl className="my-6 grid grid-cols-1 gap-5 border-y border-[#111111]/12 py-5 sm:grid-cols-3">
              {activeRole.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="sr-only">{m.label}</dt>
                  <dd className="font-v2-serif text-[2rem] leading-none text-[#111111] tabular-nums">
                    {m.value}
                  </dd>
                  <dd className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#666666]">
                    {m.label}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="space-y-3.5">
              {visibleHighlights.map((item, hIdx) => (
                <li
                  key={hIdx}
                  className="flex gap-3 text-[15px] leading-[1.65] text-[#333333]"
                >
                  <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 bg-[#9C2F55]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {hiddenCount > 0 && (
              <button
                type="button"
                onClick={() => setExpandedRoleId(isExpanded ? null : activeRole.id)}
                className="mt-6 inline-flex min-h-[40px] items-center rounded-[6px] border border-[#111111]/20 bg-white px-4 py-2 text-sm font-medium text-[#111111] transition-colors hover:border-[#9C2F55] hover:text-[#9C2F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C2F55]"
              >
                {isExpanded
                  ? "Show fewer accomplishments"
                  : `Show all ${activeRole.highlights.length} accomplishments (+${hiddenCount} more)`}
              </button>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
