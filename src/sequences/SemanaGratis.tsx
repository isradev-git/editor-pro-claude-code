import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {ChromaticText} from "../components/ChromaticText";

export const SemanaGratis: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const chromaFlash = interpolate(frame, [0, 15], [0.15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [245, 270], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const q1 = spring({fps, frame: frame - 10, config: {damping: 14}});
  const dateSpring = spring({fps, frame: frame - 35, config: {damping: 10, stiffness: 80}});
  const gratisSpring = spring({fps, frame: frame - 80, config: {damping: 12}});
  const semanaSpring = spring({fps, frame: frame - 130, config: {damping: 14}});
  const persuadeSpring = spring({fps, frame: frame - 185, config: {damping: 16}});

  const glowPulse = 0.8 + Math.sin((frame / 30) * Math.PI * 2) * 0.2;

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <AbsoluteFill>
        <Img
          src={staticFile("assets/edep/KAELO.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.2,
            filter: "saturate(0.3) sepia(0.5) brightness(0.4)",
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: "rgba(0,0,0,0.8)"}} />

      {frame < 20 && (
        <AbsoluteFill
          style={{
            background: `rgba(255,58,24,${chromaFlash})`,
            mixBlendMode: "screen",
          }}
        />
      )}

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 50px",
          gap: 18,
        }}
      >
        <div
          style={{
            opacity: q1,
            transform: `translateY(${interpolate(q1, [0, 1], [30, 0])}px)`,
            fontFamily: "'Space Mono', monospace",
            fontSize: 20,
            color: "#6b6b5a",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          ¿No tienes Kindle Unlimited?
        </div>

        {/* 20 – 25 counter */}
        <div
          style={{
            opacity: dateSpring,
            transform: `scale(${interpolate(dateSpring, [0, 1], [0.8, 1])})`,
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginTop: 8,
          }}
        >
          {["20", "–", "25"].map((char) => (
            <div
              key={char}
              style={{
                fontFamily: "Conthrax, monospace",
                fontSize: char === "–" ? 48 : 96,
                fontWeight: 700,
                color: "#cc7722",
                textShadow: `0 0 ${60 * glowPulse}px rgba(204,119,34,${glowPulse * 0.9}), 0 0 120px rgba(204,119,34,0.3)`,
                letterSpacing: char === "–" ? 0 : "-0.02em",
                lineHeight: 1,
              }}
            >
              {char}
            </div>
          ))}
        </div>

        <div
          style={{
            opacity: dateSpring,
            fontFamily: "Conthrax, monospace",
            fontSize: 22,
            color: "#e8e8d0",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            marginTop: -12,
          }}
        >
          DE ABRIL
        </div>

        <ChromaticText
          text="EL EBOOK ES GRATIS"
          frame={frame}
          startFrame={80}
          springVal={gratisSpring}
          fontSize={58}
          color="#ff3a18"
          glowColor="rgba(255,58,24,0.8)"
        />

        <div
          style={{
            opacity: semanaSpring,
            transform: `translateY(${interpolate(semanaSpring, [0, 1], [20, 0])}px)`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: "Conthrax, monospace",
              fontSize: 26,
              color: "#e8e8d0",
              letterSpacing: "0.05em",
            }}
          >
            La Semana Gratis de El Dios en la Placa
          </div>
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 18,
              color: "#6b6b5a",
              marginTop: 8,
              letterSpacing: "0.1em",
            }}
          >
            Celebrando el Día del Libro 📖
          </div>
        </div>

        <div
          style={{
            opacity: persuadeSpring,
            transform: `translateY(${interpolate(persuadeSpring, [0, 1], [20, 0])}px)`,
            textAlign: "center",
            marginTop: 8,
            padding: "16px 24px",
            border: "1px solid rgba(204,119,34,0.2)",
            borderRadius: 4,
            background: "rgba(204,119,34,0.05)",
          }}
        >
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 16,
              color: "#cc7722",
              lineHeight: 1.7,
            }}
          >
            Si tienes dudas... es tu oportunidad.
            <br />
            Lee. Decide. Sin riesgo.
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
