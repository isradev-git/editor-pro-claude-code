import {AbsoluteFill, Series, staticFile} from "remotion";
import {BioParticles} from "../components/BioParticles";
import {ScanLines} from "../components/ScanLines";
import {CTAFinal} from "../sequences/CTAFinal";
import {Hook} from "../sequences/Hook";
import {IntroAtmosferica} from "../sequences/IntroAtmosferica";
import {KindleUnlimited} from "../sequences/KindleUnlimited";
import {SemanaGratis} from "../sequences/SemanaGratis";

// Load Conthrax + Space Mono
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

export const VideoVertical: React.FC = () => {
  return (
    <AbsoluteFill style={{background: "#000000"}}>
      <BioParticles width={1080} height={1920} />
      <ScanLines />
      <Series>
        {/* Bloque 0 — Intro 0–60 (2s) */}
        <Series.Sequence durationInFrames={60}>
          <IntroAtmosferica />
        </Series.Sequence>
        {/* Bloque 1 — Hook 60–210 (5s) */}
        <Series.Sequence durationInFrames={150}>
          <Hook />
        </Series.Sequence>
        {/* Bloque 2 — Kindle 210–420 (7s) */}
        <Series.Sequence durationInFrames={210}>
          <KindleUnlimited />
        </Series.Sequence>
        {/* Bloque 3 — Semana Gratis 420–690 (9s) */}
        <Series.Sequence durationInFrames={270}>
          <SemanaGratis />
        </Series.Sequence>
        {/* Bloque 4 — CTA 690–900 (7s) */}
        <Series.Sequence durationInFrames={210}>
          <CTAFinal />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
