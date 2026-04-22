import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const CTAFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const flashOpacity = interpolate(frame, [0, 15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [185, 210], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleSpring = spring({fps, frame: frame - 18, config: {damping: 12, stiffness: 100}});
  const authorSpring = spring({fps, frame: frame - 45, config: {damping: 14}});
  const ctaSpring = spring({fps, frame: frame - 75, config: {damping: 14}});
  const lineSpring = spring({fps, frame: frame - 35, config: {damping: 20}});

  const glowIntensity = 0.6 + Math.sin((frame / 30) * Math.PI) * 0.4;
  const lineWidth = interpolate(lineSpring, [0, 1], [0, 200]);

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <AbsoluteFill>
        <Img
          src={staticFile("assets/edep/portada.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.3,
            filter: "saturate(0.5) brightness(0.6)",
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.95) 100%)",
        }}
      />

      {/* white flash */}
      <AbsoluteFill style={{background: "white", opacity: flashOpacity}} />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          padding: "0 60px",
        }}
      >
        <div style={{width: lineWidth, height: 1, background: "linear-gradient(90deg, transparent, #cc7722, transparent)"}} />

        <div
          style={{
            opacity: titleSpring,
            transform: `scale(${interpolate(titleSpring, [0, 1], [0.9, 1])})`,
            fontFamily: "Conthrax, monospace",
            fontSize: 64,
            fontWeight: 700,
            color: "#e8e8d0",
            textAlign: "center",
            letterSpacing: "0.05em",
            textShadow: `
              0 0 ${40 * glowIntensity}px rgba(204,119,34,${glowIntensity * 0.6}),
              0 0 ${80 * glowIntensity}px rgba(204,119,34,${glowIntensity * 0.3})
            `,
            lineHeight: 1.1,
          }}
        >
          EL DIOS
          <br />
          <span style={{color: "#cc7722"}}>EN LA PLACA</span>
        </div>

        <div
          style={{
            opacity: authorSpring,
            transform: `translateY(${interpolate(authorSpring, [0, 1], [15, 0])}px)`,
            fontFamily: "'Space Mono', monospace",
            fontSize: 20,
            color: "#6b6b5a",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
          }}
        >
          Israel Zamora Tejero
        </div>

        <div style={{width: lineWidth, height: 1, background: "linear-gradient(90deg, transparent, #cc7722, transparent)", margin: "4px 0"}} />

        <div
          style={{
            opacity: ctaSpring,
            transform: `translateY(${interpolate(ctaSpring, [0, 1], [20, 0])}px)`,
            fontFamily: "'Space Mono', monospace",
            fontSize: 16,
            color: "#6b6b5a",
            letterSpacing: "0.2em",
            textAlign: "center",
            marginTop: 8,
          }}
        >
          Disponible en Amazon · Kindle Unlimited
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
