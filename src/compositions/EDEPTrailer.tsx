import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// ─── Load Conthrax local font ─────────────────────────────────────────────────
if (typeof document !== "undefined") {
  const styleId = "conthrax-font-face";
  if (!document.getElementById(styleId)) {
    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = `
      @font-face {
        font-family: 'Conthrax';
        src: url('${staticFile("assets/edep/Conthrax-SemiBold.otf")}') format('opentype');
        font-weight: 600;
        font-style: normal;
      }
    `;
    document.head.appendChild(style);
  }
}

// Load Google fonts
if (typeof document !== "undefined") {
  const id = "edep-google-fonts";
  if (!document.getElementById(id)) {
    const link = document.createElement("link");
    link.id = id;
    link.href =
      "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }
}

// ─── Palette ──────────────────────────────────────────────────────────────────
const C = {
  black: "#030303",
  amber: "#C8933A",
  amberBright: "#F0B855",
  amberDim: "#6B4A1A",
  white: "#F2F2F2",
  whiteMuted: "#9A9A9A",
  bioGreen: "#3ADE80",
} as const;

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fi = (
  frame: number,
  from: number,
  to: number,
  outFrom: number,
  outTo: number,
) =>
  interpolate(frame, [from, to], [outFrom, outTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

// ─── Scene 1: HOOK (0–90) ─────────────────────────────────────────────────────
const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const imgOpacity = fi(frame, 0, 40, 0, 0.6);
  const pulse = Math.sin(frame * 0.18) * 0.012 + 1;

  const textOpacity = fi(frame, 35, 65, 0, 1);
  const textY = spring({fps, frame: frame - 35, config: {damping: 16, stiffness: 90}});
  const translateY = interpolate(textY, [0, 1], [40, 0]);

  return (
    <AbsoluteFill style={{background: C.black}}>
      <AbsoluteFill style={{opacity: imgOpacity}}>
        <img
          src={staticFile("assets/edep/PROLOGO.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "saturate(0.3) sepia(0.6) brightness(0.45)",
            transform: `scale(${pulse})`,
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 50% 50%, transparent 30%, rgba(3,3,3,0.88) 100%)",
        }}
      />

      {/* top amber line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: C.amber,
          opacity: fi(frame, 20, 50, 0, 0.7),
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "16%",
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: textOpacity,
          transform: `translateY(${translateY}px)`,
          padding: "0 64px",
        }}
      >
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 72,
            color: C.whiteMuted,
            margin: 0,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          En 2144,
        </p>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 2: WORLD (90–210) ──────────────────────────────────────────────────
const SceneWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const imgOpacity = fi(frame, 0, 25, 0, 0.65);
  const imgScale = fi(frame, 0, 120, 1, 1.04);
  const textOpacity = fi(frame, 20, 55, 0, 1);
  const textY = spring({fps, frame: frame - 20, config: {damping: 18, stiffness: 80}});
  const translateY = interpolate(textY, [0, 1], [40, 0]);
  const fadeOut = fi(frame, 95, 120, 1, 0);

  return (
    <AbsoluteFill style={{background: C.black, opacity: fadeOut}}>
      <AbsoluteFill style={{opacity: imgOpacity}}>
        <img
          src={staticFile("assets/edep/MAP.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "saturate(0.2) sepia(0.5) brightness(0.35)",
            transform: `scale(${imgScale})`,
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 80% 90% at 50% 60%, transparent 20%, rgba(3,3,3,0.9) 100%)",
        }}
      />

      {/* bio grid */}
      <AbsoluteFill
        style={{
          opacity: fi(frame, 30, 80, 0, 0.06),
          backgroundImage: `repeating-linear-gradient(0deg, ${C.bioGreen} 0px, transparent 1px, transparent 56px),
            repeating-linear-gradient(90deg, ${C.bioGreen} 0px, transparent 1px, transparent 56px)`,
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "16%",
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: textOpacity * fadeOut,
          transform: `translateY(${translateY}px)`,
          padding: "0 64px",
        }}
      >
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 64,
            color: C.whiteMuted,
            margin: 0,
            letterSpacing: 1,
            lineHeight: 1.3,
          }}
        >
          los cerebros
          <br />
          son servidores.
        </p>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 3: AWAKENING (210–360) ─────────────────────────────────────────────
const SceneAwakening: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const imgOpacity = fi(frame, 0, 30, 0, 0.85);
  const pulse = Math.sin(frame * 0.14) * 0.018 + 1;
  const amberPulse = Math.sin(frame * 0.14) * 0.15 + 0.65;

  const textOpacity = fi(frame, 45, 75, 0, 1);
  const textScale = spring({fps, frame: frame - 45, config: {damping: 10, stiffness: 70}});
  const textScaleVal = interpolate(textScale, [0, 1], [0.8, 1]);
  const fadeOut = fi(frame, 125, 150, 1, 0);

  return (
    <AbsoluteFill style={{background: C.black}}>
      <AbsoluteFill style={{opacity: imgOpacity * fadeOut}}>
        <img
          src={staticFile("assets/edep/LOTE909.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "saturate(0.5) sepia(0.8) brightness(0.5) hue-rotate(-10deg)",
            transform: `scale(${pulse})`,
          }}
        />
      </AbsoluteFill>

      {/* amber pulse bloom */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 55% 65% at 50% 45%, rgba(200,147,58,${amberPulse * 0.14}) 0%, transparent 70%)`,
          opacity: fadeOut,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 75% 85% at 50% 50%, transparent 25%, rgba(3,3,3,0.88) 100%)",
          opacity: fadeOut,
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "14%",
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: textOpacity * fadeOut,
          transform: `scale(${textScaleVal})`,
          padding: "0 64px",
        }}
      >
        <p
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            fontSize: 120,
            color: C.amberBright,
            margin: 0,
            letterSpacing: -2,
            textShadow: `0 0 50px rgba(200,147,58,0.7), 0 0 100px rgba(200,147,58,0.3)`,
          }}
        >
          Uno despertó.
        </p>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 4: MONTAGE (360–570) ───────────────────────────────────────────────
const MONTAGE_IMAGES = [
  "KAELO.png",
  "CAPITULO 1.png",
  "VALERY.png",
  "CAPITULO 3.png",
  "JAX.png",
  "CAPITULO 5.png",
  "THORNE.png",
  "AETHELGARD.png",
];

const MontageSlide: React.FC<{
  src: string;
  startFrame: number;
  endFrame: number;
  globalFrame: number;
}> = ({src, startFrame, endFrame, globalFrame}) => {
  const local = globalFrame - startFrame;
  const duration = endFrame - startFrame;
  const opacity = interpolate(local, [0, 8, duration - 6, duration], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(local, [0, duration], [1, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (globalFrame < startFrame || globalFrame > endFrame) return null;

  return (
    <AbsoluteFill style={{opacity}}>
      <img
        src={staticFile(`assets/edep/${src}`)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "saturate(0.25) sepia(0.55) brightness(0.5)",
          transform: `scale(${scale})`,
        }}
      />
    </AbsoluteFill>
  );
};

const SceneMontage: React.FC = () => {
  const frame = useCurrentFrame();

  const timing: {start: number; end: number}[] = [];
  let cursor = 0;
  MONTAGE_IMAGES.forEach((_, i) => {
    const dur = i < 4 ? 28 : 18;
    timing.push({start: cursor, end: cursor + dur});
    cursor += dur;
  });

  const fadeOut = fi(frame, 185, 210, 1, 0);

  return (
    <AbsoluteFill style={{background: C.black}}>
      {MONTAGE_IMAGES.map((img, i) => (
        <MontageSlide
          key={img}
          src={img}
          startFrame={timing[i].start}
          endFrame={timing[i].end}
          globalFrame={frame}
        />
      ))}

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 80% 90% at 50% 50%, transparent 30%, rgba(3,3,3,0.75) 100%)",
          opacity: fadeOut,
        }}
      />

      {timing.map(({start}, i) => {
        const local = frame - start;
        if (local < 0 || local > 6) return null;
        const flashOpacity = interpolate(local, [0, 2, 6], [0, 0.4, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <AbsoluteFill
            key={`flash-${i}`}
            style={{
              background: `linear-gradient(180deg, transparent 30%, rgba(200,147,58,${flashOpacity}) 50%, transparent 70%)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ─── Scene 5: TITLE (570–720) ─────────────────────────────────────────────────
const SceneTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bgOpacity = fi(frame, 0, 30, 0, 1);
  const imgOpacity = fi(frame, 0, 40, 0, 0.2);

  const titleScale = spring({fps, frame: frame - 10, config: {damping: 11, stiffness: 65}});
  const titleScaleVal = interpolate(titleScale, [0, 1], [0.75, 1]);
  const titleOpacity = fi(frame, 10, 50, 0, 1);

  const subOpacity = fi(frame, 65, 90, 0, 1);
  const subY = spring({fps, frame: frame - 65, config: {damping: 16, stiffness: 90}});
  const subTranslateY = interpolate(subY, [0, 1], [24, 0]);

  const amberGlow = Math.sin(frame * 0.12) * 0.1 + 0.5;
  const fadeOut = fi(frame, 120, 150, 1, 0);

  return (
    <AbsoluteFill style={{background: C.black, opacity: bgOpacity * fadeOut}}>
      <AbsoluteFill style={{opacity: imgOpacity}}>
        <img
          src={staticFile("assets/edep/LOTE909.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "saturate(0) brightness(0.4) sepia(1)",
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 60% 50% at 50% 50%, rgba(200,147,58,${amberGlow * 0.14}) 0%, transparent 65%)`,
        }}
      />

      {/* deco lines */}
      {[100, 1820].map((top) => (
        <div
          key={top}
          style={{
            position: "absolute",
            top,
            left: "8%",
            right: "8%",
            height: 1,
            background: `linear-gradient(90deg, transparent, ${C.amberDim}, transparent)`,
            opacity: fi(frame, 5, 30, 0, 0.8),
          }}
        />
      ))}

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          padding: "0 56px",
        }}
      >
        {/* Title — Conthrax */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `scale(${titleScaleVal})`,
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontFamily: "'Conthrax', 'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: 128,
              lineHeight: 0.95,
              color: C.white,
              margin: 0,
              letterSpacing: -1,
              textTransform: "uppercase",
              textShadow: `0 0 70px rgba(200,147,58,0.55), 0 0 140px rgba(200,147,58,0.2)`,
            }}
          >
            El Dios
            <br />
            <span style={{color: C.amberBright}}>en la</span>
            <br />
            Placa
          </h1>
        </div>

        {/* Author */}
        <div
          style={{
            opacity: subOpacity,
            transform: `translateY(${subTranslateY}px)`,
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 48,
              color: C.whiteMuted,
              margin: 0,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            Israel Zamora Tejero
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 6: CTA (720–870) ───────────────────────────────────────────────────
const SceneCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bgOpacity = fi(frame, 0, 20, 0, 1);
  const imgOpacity = fi(frame, 0, 35, 0, 0.22);

  const line1Opacity = fi(frame, 15, 45, 0, 1);
  const line1Y = spring({fps, frame: frame - 15, config: {damping: 14, stiffness: 100}});
  const line1Translate = interpolate(line1Y, [0, 1], [36, 0]);

  const line2Opacity = fi(frame, 50, 85, 0, 1);
  const line2Scale = spring({fps, frame: frame - 50, config: {damping: 9, stiffness: 60}});
  const line2ScaleVal = interpolate(line2Scale, [0, 1], [0.78, 1]);

  const glowPulse = Math.sin(frame * 0.22) * 0.3 + 0.7;

  const handleOpacity = fi(frame, 85, 115, 0, 1);
  const handleY = spring({fps, frame: frame - 85, config: {damping: 16, stiffness: 90}});
  const handleTranslate = interpolate(handleY, [0, 1], [20, 0]);

  return (
    <AbsoluteFill style={{background: C.black, opacity: bgOpacity}}>
      <AbsoluteFill style={{opacity: imgOpacity}}>
        <img
          src={staticFile("assets/edep/CAPITULO 9.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "saturate(0.15) sepia(0.7) brightness(0.35)",
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 90% 100% at 50% 80%, transparent 0%, rgba(3,3,3,0.95) 60%)",
        }}
      />

      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 50% 40% at 50% 52%, rgba(200,147,58,${glowPulse * 0.1}) 0%, transparent 70%)`,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          padding: "0 64px",
        }}
      >
        {/* "Gratis en digital" */}
        <div
          style={{
            opacity: line1Opacity,
            transform: `translateY(${line1Translate}px)`,
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 56,
              color: C.whiteMuted,
              margin: 0,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            Gratis en digital
          </p>
        </div>

        {/* Dates */}
        <div
          style={{
            opacity: line2Opacity,
            transform: `scale(${line2ScaleVal})`,
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'Conthrax', 'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: 200,
              color: C.amberBright,
              margin: 0,
              letterSpacing: -4,
              lineHeight: 0.88,
              textShadow: `0 0 60px rgba(240,184,85,${glowPulse * 0.8}), 0 0 120px rgba(200,147,58,0.35)`,
            }}
          >
            20–25
          </p>
          <p
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: 72,
              color: C.white,
              margin: "12px 0 0",
              letterSpacing: 2,
              textTransform: "uppercase",
              opacity: 0.9,
            }}
          >
            de abril
          </p>
        </div>

        {/* separator */}
        <div
          style={{
            width: 100,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${C.amber}, transparent)`,
            opacity: line2Opacity,
          }}
        />

        {/* Handle */}
        <div
          style={{
            opacity: handleOpacity,
            transform: `translateY(${handleTranslate}px)`,
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 44,
              color: C.whiteMuted,
              margin: 0,
              letterSpacing: 1,
            }}
          >
            @isra.thevikingmonkey
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 7: OUTRO (870–900) ─────────────────────────────────────────────────
const SceneOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = fi(frame, 0, 30, 1, 0);
  return (
    <AbsoluteFill
      style={{
        background: C.black,
        opacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 4,
          height: 4,
          borderRadius: "50%",
          background: C.amber,
          boxShadow: `0 0 ${28 + Math.sin(frame * 0.8) * 10}px ${C.amber}`,
          opacity: interpolate(frame, [0, 15, 30], [1, 0.4, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </AbsoluteFill>
  );
};

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export const EDEPTrailer: React.FC = () => {
  return (
    <AbsoluteFill style={{background: C.black}}>
      <Audio src={staticFile("assets/edep/trailer-music.wav")} volume={0.75} />

      <Sequence from={0} durationInFrames={90}>
        <SceneHook />
      </Sequence>

      <Sequence from={90} durationInFrames={120}>
        <SceneWorld />
      </Sequence>

      <Sequence from={210} durationInFrames={150}>
        <SceneAwakening />
      </Sequence>

      <Sequence from={360} durationInFrames={210}>
        <SceneMontage />
      </Sequence>

      <Sequence from={570} durationInFrames={150}>
        <SceneTitle />
      </Sequence>

      <Sequence from={720} durationInFrames={150}>
        <SceneCTA />
      </Sequence>

      <Sequence from={870} durationInFrames={30}>
        <SceneOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
