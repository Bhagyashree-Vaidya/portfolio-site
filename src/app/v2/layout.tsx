import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import V2Navigation, { type SearchCatalogItem } from "@/components/v2/V2Navigation";
import { CASE_STUDIES, EXPERTISE, INSIGHTS, docPath } from "@/content/registry";
import { DECKS } from "@/content/teardowns/decks";
import { publishedPosts, postPath } from "@/content/blog";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-v2-serif",
});

export const metadata: Metadata = {
  title: "Shree Vaidya | Senior Product Manager, AI & Search (v2 Preview)",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  const recentPosts = publishedPosts().slice(0, 6);

  const searchCatalog: SearchCatalogItem[] = [
    { label: "Experience & outcomes", href: "#resume", group: "Section", note: "VWO, Unity, Stallion, UW" },
    { label: "Featured builds", href: "#work", group: "Section", note: "7 products & tools" },
    { label: "Product teardowns", href: "#teardowns", group: "Section", note: "7 slide decks" },
    { label: "Education & research", href: "#education", group: "Section", note: "UW MS, PAMA, IMT 570" },
    { label: "Recommendations", href: "#evidence", group: "Section", note: "6 LinkedIn letters" },
    { label: "Contact", href: "#contact", group: "Section" },
    ...CASE_STUDIES.map((d) => ({ label: d.title, href: docPath(d), group: "Case study" })),
    ...EXPERTISE.map((d) => ({ label: d.title, href: docPath(d), group: "Expertise" })),
    ...INSIGHTS.map((d) => ({ label: d.title, href: docPath(d), group: "Insight" })),
    ...DECKS.map((d) => ({ label: d.title, href: `/teardowns/decks/${d.id}`, group: "Teardown" })),
    { label: "Confirmation bias in LLM analytics", href: "/research/confirmation-bias-ai", group: "Research" },
    { label: "PAMA collaborative biography", href: "/projects/pama", group: "Project" },
    { label: "Full text résumé", href: "/resume", group: "Page" },
    ...recentPosts.map((p) => ({ label: p.title, href: postPath(p), group: "Blog", note: p.date })),
  ];

  return (
    <div className={`${instrumentSerif.variable} min-h-screen bg-white text-[#111111]`}>
      <a
        href="#v2-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[6px] focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>
      <V2Navigation searchCatalog={searchCatalog} />
      {children}
    </div>
  );
}
