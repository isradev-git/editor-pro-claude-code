import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {OrganicWipe} from "../components/OrganicWipe";
import {PulseIcon} from "../components/PulseIcon";

export const KindleUnlimited: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const wipeProgress = spring({fps, frame, config: {damping: 20, stiffness: 80}});
  const fadeOut = interpolate(frame, [185, 210], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const line1 = spring({fps, frame: frame - 15, config: {damping: 14}});
  const line2 = spring({fps, frame: frame - 35, config: {damping: 14}});
  const line3 = spring({fps, frame: frame - 65, config: {damping: 14}});
  const iconSpring = spring({fps, frame: frame - 100, config: {damping: 10, stiffness: 80}});

  const ty = (s: number) => interpolate(s, [0, 1], [50, 0]);
  const lineHeight = interpolate(iconSpring, [0, 1], [0, 40]);

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <AbsoluteFill>
        <Img
          src={staticFile("assets/edep/LOTE909.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.25,
            filter: "saturate(0.4) sepia(0.3) brightness(0.5)",
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: "rgba(0,0,0,0.75)"}} />

      <OrganicWipe progress={wipeProgress} />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 60px",
          gap: 20,
        }}
      >
        <div
          style={{
            transform: `translateY(${ty(line1)}px)`,
            opacity: line1,
            fontFamily: "'Space Mono', monospace",
            fontSize: 22,
            color: "#6b6b5a",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
          }}
        >
          Si tienes Kindle Unlimited...
        </div>

        <div
          style={{
            transform: `translateY(${ty(line2)}px)`,
            opacity: line2,
            fontFamily: "Conthrax, monospace",
            fontSize: 52,
            fontWeight: 700,
            color: "#e8e8d0",
            textAlign: "center",
            lineHeight: 1.1,
            letterSpacing: "0.02em",
          }}
        >
          Ya puedes leer
          <br />
          <span
            style={{
              color: "#cc7722",
              textShadow:
                "0 0 40px rgba(204,119,34,0.9), 0 0 100px rgba(204,119,34,0.4)",
            }}
          >
            El Dios en la Placa
          </span>
        </div>

        <div
          style={{
            transform: `translateY(${ty(line3)}px)`,
            opacity: line3,
            fontFamily: "Conthrax, monospace",
            fontSize: 34,
            color: "#e8e8d0",
            letterSpacing: "0.3em",
            textAlign: "center",
          }}
        >
          COMPLETO
          <span style={{color: "#cc7722", marginLeft: 12}}>·</span>
          Sin coste adicional
        </div>

        <div
          style={{
            width: 2,
            height: lineHeight,
            background: "linear-gradient(180deg, #cc7722, transparent)",
            margin: "8px 0",
          }}
        />

        <div style={{transform: `scale(${iconSpring})`, opacity: iconSpring}}>
          <PulseIcon />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
