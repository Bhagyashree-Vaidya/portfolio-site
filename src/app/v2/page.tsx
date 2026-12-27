import TreeStory from "@/components/TreeStory";
import { FooterScene } from "@/components/ContactFooter";
import V2Hero from "@/components/v2/V2Hero";
import V2PressStrip from "@/components/v2/V2PressStrip";
import V2Experience from "@/components/v2/V2Experience";
import V2FeaturedWork from "@/components/v2/V2FeaturedWork";
import V2ProductTeardowns from "@/components/v2/V2ProductTeardowns";
import V2ExpertiseAndWriting from "@/components/v2/V2ExpertiseAndWriting";
import V2EducationAndAccolades from "@/components/v2/V2EducationAndAccolades";
import V2Recommendations from "@/components/v2/V2Recommendations";
import V2Footer from "@/components/v2/V2Footer";

export default function V2HomePage() {
  return (
    <main
      id="v2-main"
      className="flex min-h-screen w-full flex-col items-center justify-between bg-white pb-24 lg:pb-0"
    >
      <div className="grid w-full grid-cols-[minmax(0,1fr)]">
        {/* Signature scroll-dissolving paper-cut tree layer (subtle botanical watermark) */}
        <div className="col-start-1 row-start-1 h-full w-full pointer-events-none z-0">
          <div className="sticky top-0 h-screen w-full overflow-visible opacity-[0.16] lg:opacity-[0.20]">
            <TreeStory />
          </div>
        </div>

        {/* Crisp Swiss-editorial content layer */}
        <div className="col-start-1 row-start-1 z-10 w-full min-w-0">
          <V2Hero />
          <V2PressStrip />
          <V2Experience />
          <V2FeaturedWork />
          <V2ProductTeardowns />
          <V2ExpertiseAndWriting />
          <V2EducationAndAccolades />
          <V2Recommendations />
          <V2Footer />
        </div>
      </div>

      {/* Signature layered paper-cut campus scene with overlapping spire */}
      <FooterScene />
    </main>
  );
}
