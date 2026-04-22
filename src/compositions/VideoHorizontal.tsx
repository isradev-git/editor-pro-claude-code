import {AbsoluteFill, Series, staticFile} from "remotion";
import {BioParticles} from "../components/BioParticles";
import {ScanLines} from "../components/ScanLines";
import {CTAFinal} from "../sequences/CTAFinal";
import {Hook} from "../sequences/Hook";
import {IntroAtmosferica} from "../sequences/IntroAtmosferica";
import {KindleUnlimited} from "../sequences/KindleUnlimited";
import {SemanaGratis} from "../sequences/SemanaGratis";

// Font loading (idempotent — EDEPTrailer may have already loaded Conthrax)
if (typeof document !== "undefined") {
  const id = "edep-promo-fonts";
  if (!document.getElementById(id)) {
    const style = document.createElement("style");
    style.id = id;
    style.textContent = `
      @font-face {
        font-family: 'Conthrax';
        src: url('${staticFile("assets/edep/Conthrax-SemiBold.otf")}') format('opentype');
        font-weight: 600;
        font-style: normal;
      }
    `;
    document.head.appendChild(style);
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }
}

// Scale wrapper: sequences were designed for 1080×1920.
// At 1920×1080 we letterbox them centered with uniform scale ≈0.5625 (1080/1920).
const SCALE = 1080 / 1920;

export const VideoHorizontal: React.FC = () => {
  return (
    <AbsoluteFill style={{background: "#000000"}}>
      <BioParticles width={1920} height={1080} />
      <ScanLines />
      {/* Scale the vertical content down and center it */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 1080,
            height: 1920,
            transform: `scale(${SCALE})`,
            transformOrigin: "center center",
            position: "relative",
          }}
        >
          <Series>
            <Series.Sequence durationInFrames={60}>
              <IntroAtmosferica />
            </Series.Sequence>
            <Series.Sequence durationInFrames={150}>
              <Hook />
            </Series.Sequence>
            <Series.Sequence durationInFrames={210}>
              <KindleUnlimited />
            </Series.Sequence>
            <Series.Sequence durationInFrames={270}>
              <SemanaGratis />
            </Series.Sequence>
            <Series.Sequence durationInFrames={210}>
              <CTAFinal />
            </Series.Sequence>
          </Series>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
