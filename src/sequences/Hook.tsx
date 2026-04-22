import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {GlitchText} from "../components/GlitchText";

const LINES = [
  "¿Y si el siguiente",
  "paso de la computación...",
  "fuera biológico?",
];

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bgOpacity = interpolate(frame, [0, 15], [0, 1], {extrapolateRight: "clamp"});
  const fadeOut = interpolate(frame, [130, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtextOpacity = interpolate(frame, [75, 95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineWidth = interpolate(subtextOpacity, [0, 1], [0, 120]);

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <AbsoluteFill style={{opacity: bgOpacity * 0.4}}>
        <Img
          src={staticFile("assets/edep/PROLOGO.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "saturate(0.3) sepia(0.4) brightness(0.45)",
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: "rgba(0,0,0,0.7)"}} />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 60px",
          gap: 16,
        }}
      >
        {LINES.map((line, i) => {
          const startFrame = i * 30;
          const wordSpring = spring({
            fps,
            frame: frame - startFrame,
            config: {damping: 12, stiffness: 120},
          });
          const wordOpacity = interpolate(frame - startFrame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const translateY = interpolate(wordSpring, [0, 1], [40, 0]);
          const isLast = i === LINES.length - 1;

          return (
            <div
              key={i}
              style={{
                transform: `translateY(${translateY}px)`,
                opacity: wordOpacity,
                fontFamily: "Conthrax, monospace",
                fontSize: isLast ? 56 : 42,
                fontWeight: 700,
                color: isLast ? "#cc7722" : "#e8e8d0",
                textAlign: "center",
                lineHeight: 1.1,
                textShadow: isLast
                  ? "0 0 40px rgba(204,119,34,0.8), 0 0 80px rgba(204,119,34,0.4)"
                  : "0 2px 20px rgba(0,0,0,0.8)",
                letterSpacing: "0.02em",
              }}
            >
              {isLast ? (
                <GlitchText text={line} frame={frame} startFrame={startFrame + 10} />
              ) : (
                line
              )}
            </div>
          );
        })}

        <div
          style={{
            opacity: subtextOpacity,
            fontFamily: "'Space Mono', monospace",
            fontSize: 18,
            color: "#6b6b5a",
            marginTop: 32,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          2044 · Los organoides han reemplazado al silicio
        </div>

        <div
          style={{
            opacity: subtextOpacity,
            width: lineWidth,
            height: 1,
            background: "linear-gradient(90deg, transparent, #cc7722, transparent)",
            marginTop: 8,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
