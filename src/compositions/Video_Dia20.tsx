import React from 'react';
import {
  AbsoluteFill,
  Series,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {GlitchText} from '../components/GlitchText';
import {BioParticles} from '../components/BioParticles';
import {ScanLines} from '../components/ScanLines';
import {ChromaticText} from '../components/ChromaticText';
import {OrganicWipe} from '../components/OrganicWipe';

if (typeof document !== 'undefined') {
  const fontStyleId = 'dia20-font-face';
  if (!document.getElementById(fontStyleId)) {
    const style = document.createElement('style');
    style.id = fontStyleId;
    style.textContent = `
      @font-face {
        font-family: 'Conthrax';
        src: url('${staticFile('assets/edep/Conthrax-SemiBold.otf')}') format('opentype');
        font-weight: 600;
        font-style: normal;
      }
    `;
    document.head.appendChild(style);
  }
  const gfId = 'dia20-google-fonts';
  if (!document.getElementById(gfId)) {
    const link = document.createElement('link');
    link.id = gfId;
    link.href =
      'https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
}

const C = {
  black: '#000000',
  amber: '#cc7722',
  red: '#ff3a18',
  text: '#e8e8d0',
  dim: '#6b6b5a',
};

const FTitle = 'Conthrax, monospace';
const FMono = "'Space Mono', monospace";

const fadeIn = (frame: number, start: number, dur = 20) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

interface BgImageProps {
  src: string;
  imgScale?: number;
  opacity?: number;
  overlay?: string;
  vignette?: boolean;
}

const BgImage: React.FC<BgImageProps> = ({
  src,
  imgScale = 1,
  opacity = 1,
  overlay,
  vignette = true,
}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${staticFile(src)})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transform: `scale(${imgScale})`,
        transformOrigin: 'center',
        opacity,
      }}
    />
    {vignette && (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.85) 100%)',
        }}
      />
    )}
    {overlay && (
      <div style={{position: 'absolute', inset: 0, background: overlay}} />
    )}
  </AbsoluteFill>
);

// ─── BLOQUE 0 — Flash de arranque (45f) ──────────────────────────────────────

const Bloque0_Flash: React.FC = () => {
  const frame = useCurrentFrame();

  const flashOpacity = interpolate(frame, [0, 15], [1, 0], {
    extrapolateRight: 'clamp',
  });
  const textOpacity = interpolate(frame, [2, 10, 35, 45], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: C.black}}>
      <AbsoluteFill
        style={{background: '#ffffff', opacity: flashOpacity, pointerEvents: 'none'}}
      />
      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: textOpacity,
        }}
      >
        <GlitchText
          text="2044"
          frame={frame}
          startFrame={0}
          color="#ffffff"
          fontSize={120}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── BLOQUE 1 — Hook visual (135f) ───────────────────────────────────────────

const Bloque1_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bgScale = interpolate(frame, [0, 135], [1.05, 1.12], {
    extrapolateRight: 'clamp',
  });

  const s1 = spring({fps, frame: Math.max(0, frame - 15), config: {damping: 14, stiffness: 100}});
  const s2 = spring({fps, frame: Math.max(0, frame - 40), config: {damping: 14, stiffness: 100}});
  const s3 = spring({fps, frame: Math.max(0, frame - 65), config: {damping: 14, stiffness: 100}});

  const subFade = fadeIn(frame, 95, 20);
  // Exit: fade out only — no scale to avoid white flash
  const exitFade =
    frame >= 118
      ? interpolate(frame, [118, 135], [1, 0], {extrapolateRight: 'clamp'})
      : 1;

  const lineStyle = (sp: number): React.CSSProperties => ({
    opacity: sp,
    transform: `translateY(${interpolate(sp, [0, 1], [40, 0])}px)`,
    fontFamily: FTitle,
    fontSize: 46,
    color: C.text,
    letterSpacing: '0.02em',
    marginBottom: 10,
    lineHeight: 1.2,
    textAlign: 'center' as const,
  });

  return (
    <AbsoluteFill style={{background: C.black, opacity: exitFade}}>
      <BgImage src="assets/edep/portada.png" imgScale={bgScale} overlay="rgba(204,119,34,0.04)" />
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingBottom: 220,
          paddingLeft: 60,
          paddingRight: 60,
        }}
      >
        <div style={lineStyle(s1)}>Los organoides</div>
        <div style={lineStyle(s2)}>han reemplazado</div>
        <div
          style={{
            opacity: s3,
            transform: `translateY(${interpolate(s3, [0, 1], [40, 0])}px)`,
            marginBottom: 32,
          }}
        >
          <GlitchText
            text="al silicio."
            frame={frame}
            startFrame={65}
            color={C.amber}
            fontSize={50}
          />
        </div>
        <div
          style={{
            opacity: subFade,
            fontFamily: FMono,
            fontSize: 26,
            color: C.dim,
            letterSpacing: '0.15em',
            textAlign: 'center',
          }}
        >
          SECTOR 9 · EL POZO · 455M BAJO EL NIVEL DEL MAR
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── BLOQUE 2 — Título del libro (210f) ──────────────────────────────────────

const Bloque2_Titulo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const wipeProgress = spring({fps, frame, config: {damping: 18, stiffness: 60}});
  const bgScale = interpolate(frame, [0, 210], [1.0, 1.06], {extrapolateRight: 'clamp'});
  const authorFade = fadeIn(frame, 20, 20);
  const lineTopWidth = interpolate(frame, [35, 55], [0, 160], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleSpring = spring({fps, frame: Math.max(0, frame - 50), config: {damping: 10, stiffness: 120}});
  const glowPulse = 0.7 + Math.sin((frame / 30) * Math.PI) * 0.3;
  const lineBottomWidth = interpolate(frame, [120, 140], [0, 160], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgeFade = fadeIn(frame, 140, 20);

  const midGlitch = frame >= 160 && frame < 168;
  const glitchX = midGlitch ? Math.sin(frame * 17) * 3 : 0;

  // Exit: fade to black only — no scale
  const textFade =
    frame >= 185
      ? interpolate(frame, [185, 210], [1, 0], {extrapolateRight: 'clamp'})
      : 1;

  return (
    <AbsoluteFill style={{background: C.black}}>
      <OrganicWipe progress={wipeProgress} />
      <BgImage
        src="assets/edep/portada.png"
        imgScale={bgScale}
        overlay="rgba(255,58,24,0.06)"
      />
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translateX(${glitchX}px)`,
          opacity: textFade,
        }}
      >
        <div
          style={{
            opacity: authorFade,
            fontFamily: FMono,
            fontSize: 26,
            color: C.dim,
            letterSpacing: '0.3em',
            marginBottom: 18,
          }}
        >
          ISRAEL ZAMORA TEJERO
        </div>

        <div
          style={{
            width: lineTopWidth,
            height: 1,
            background: `linear-gradient(90deg, transparent, ${C.amber}, transparent)`,
            marginBottom: 22,
          }}
        />

        <div
          style={{
            opacity: titleSpring,
            transform: `translateY(${interpolate(titleSpring, [0, 1], [30, 0])}px)`,
            textAlign: 'center',
            lineHeight: 1.05,
            marginBottom: 4,
          }}
        >
          <div
            style={{
              fontFamily: FTitle,
              fontSize: 82,
              fontWeight: 700,
              color: C.text,
              letterSpacing: '0.02em',
              lineHeight: 1.1,
            }}
          >
            EL DIOS
          </div>
          <div
            style={{
              textShadow: `0 0 60px rgba(204,119,34,${glowPulse * 0.8}), 0 0 120px rgba(204,119,34,${glowPulse * 0.3})`,
            }}
          >
            <GlitchText
              text="EN LA PLACA"
              frame={frame}
              startFrame={50}
              color={C.amber}
              fontSize={82}
            />
          </div>
        </div>

        <div
          style={{
            width: lineBottomWidth,
            height: 1,
            background: `linear-gradient(90deg, transparent, ${C.amber}, transparent)`,
            marginTop: 22,
            marginBottom: 22,
          }}
        />

        <div
          style={{
            opacity: badgeFade,
            fontFamily: FMono,
            fontSize: 26,
            color: C.dim,
            letterSpacing: '0.25em',
            border: `1px solid rgba(204,119,34,0.2)`,
            padding: '10px 20px',
            borderRadius: 2,
            background: 'rgba(204,119,34,0.04)',
          }}
        >
          CIENCIA FICCIÓN BIOPUNK
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── BLOQUE 3 — "Empieza Hoy" + Fechas (240f) ────────────────────────────────

const Bloque3_Fechas: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const amberFlash = interpolate(frame, [0, 5], [0.3, 0], {extrapolateRight: 'clamp'});
  const bgScale = interpolate(frame, [0, 240], [1.0, 1.04], {extrapolateRight: 'clamp'});

  const s1 = spring({fps, frame: Math.max(0, frame - 10), config: {damping: 14, stiffness: 100}});
  const s2 = spring({fps, frame: Math.max(0, frame - 30), config: {damping: 12, stiffness: 100}});
  const text3Fade = fadeIn(frame, 70, 20);

  const num20Spring = spring({fps, frame: Math.max(0, frame - 120), config: {damping: 12, stiffness: 140}});
  const dashFade = fadeIn(frame, 134, 10);
  const num24Spring = spring({fps, frame: Math.max(0, frame - 143), config: {damping: 12, stiffness: 140}});

  const dateGlow = 0.6 + Math.sin((frame / 20) * Math.PI) * 0.4;
  const abrilFade = fadeIn(frame, 150, 15);
  const badgeFade = fadeIn(frame, 180, 15);

  const urgencyGlitch = frame >= 200 && frame < 210;

  const exitFade =
    frame >= 220
      ? interpolate(frame, [220, 240], [1, 0], {extrapolateRight: 'clamp'})
      : 1;

  const numStyle = (sp: number): React.CSSProperties => ({
    fontFamily: FTitle,
    fontSize: 110,
    fontWeight: 700,
    color: C.red,
    textShadow: `0 0 ${80 * dateGlow}px rgba(255,58,24,0.9), 0 0 160px rgba(255,58,24,0.4)`,
    lineHeight: 1,
    display: 'block',
    opacity: sp,
    transform: `translateY(${interpolate(sp, [0, 1], [40, 0])}px) scale(${interpolate(sp, [0, 1], [0.85, 1])})`,
  });

  return (
    <AbsoluteFill style={{background: C.black}}>
      <AbsoluteFill
        style={{
          background: `rgba(204,119,34,${amberFlash})`,
          pointerEvents: 'none',
          zIndex: 10,
        }}
      />
      <BgImage
        src="assets/edep/PROLOGO.png"
        imgScale={bgScale}
        opacity={0.15}
        overlay="rgba(0,0,0,0.85)"
      />
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: exitFade,
          gap: 8,
          paddingLeft: 60,
          paddingRight: 60,
        }}
      >
        {/* HOY EMPIEZA */}
        <div
          style={{
            opacity: s1,
            transform: `translateY(${interpolate(s1, [0, 1], [30, 0])}px)`,
            fontFamily: FMono,
            fontSize: 28,
            color: C.dim,
            letterSpacing: '0.35em',
            marginBottom: 6,
          }}
        >
          HOY EMPIEZA
        </div>

        {/* LA SEMANA GRATIS */}
        <div style={{marginBottom: 8}}>
          <ChromaticText
            text="LA SEMANA GRATIS"
            frame={frame}
            startFrame={30}
            springVal={s2}
            fontSize={58}
            color={C.text}
            glowColor="rgba(232,232,208,0.3)"
          />
        </div>

        {/* DE EL DIOS EN LA PLACA */}
        <div
          style={{
            opacity: text3Fade,
            fontFamily: FTitle,
            fontSize: 34,
            fontWeight: 700,
            color: C.amber,
            textShadow: `0 0 40px rgba(204,119,34,0.8)`,
            letterSpacing: '0.02em',
            marginBottom: 22,
            textAlign: 'center',
          }}
        >
          DE EL DIOS EN LA PLACA
        </div>

        {/* Dates 20 – 24 */}
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 6}}>
          <div style={{display: 'inline-block'}}>
            {urgencyGlitch ? (
              <GlitchText text="20" frame={frame} startFrame={200} color={C.red} fontSize={110} />
            ) : (
              <span style={numStyle(num20Spring)}>20</span>
            )}
          </div>
          <span
            style={{
              fontFamily: FTitle,
              fontSize: 80,
              color: C.red,
              opacity: dashFade * dateGlow,
              lineHeight: 1,
            }}
          >
            –
          </span>
          <div style={{display: 'inline-block'}}>
            {urgencyGlitch ? (
              <GlitchText text="24" frame={frame} startFrame={200} color={C.red} fontSize={110} />
            ) : (
              <span style={numStyle(num24Spring)}>24</span>
            )}
          </div>
        </div>

        {/* DE ABRIL */}
        <div
          style={{
            opacity: abrilFade,
            fontFamily: FTitle,
            fontSize: 30,
            color: C.text,
            letterSpacing: '0.5em',
            marginBottom: 22,
          }}
        >
          DE ABRIL
        </div>

        {/* Badge */}
        <div
          style={{
            opacity: badgeFade,
            fontFamily: FMono,
            fontSize: 26,
            color: C.dim,
            border: `1px solid rgba(204,119,34,0.25)`,
            padding: '10px 20px',
            borderRadius: 2,
            background: 'rgba(204,119,34,0.04)',
            letterSpacing: '0.1em',
          }}
        >
          EBOOK · AMAZON · GRATIS
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── BLOQUE 4 — "Sin Condiciones" (240f) ─────────────────────────────────────

const Bloque4_SinCondiciones: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const entryProgress = spring({fps, frame, config: {damping: 16, stiffness: 90}});
  const entryY = interpolate(entryProgress, [0, 1], [100, 0]);

  const questionText = '¿Tienes dudas sobre si este libro es para ti?';
  const typeChars = Math.floor(
    interpolate(frame, [15, 15 + questionText.length * 2], [0, questionText.length], {
      extrapolateRight: 'clamp',
    })
  );
  const displayQuestion = questionText.slice(0, typeChars);
  // Typing ends at frame 107 (15 + 46*2). Hold until 145, then fade.
  const questionFade =
    frame < 145
      ? fadeIn(frame, 15, 15)
      : interpolate(frame, [145, 163], [1, 0], {extrapolateRight: 'clamp'});

  const bigS1 = spring({fps, frame: Math.max(0, frame - 160), config: {damping: 10, stiffness: 120}});
  const bigS2 = spring({fps, frame: Math.max(0, frame - 175), config: {damping: 10, stiffness: 120}});

  const check1Fade = fadeIn(frame, 188, 18);
  const check2Fade = fadeIn(frame, 200, 18);
  const check3Fade = fadeIn(frame, 212, 18);
  const check1Y = interpolate(frame, [188, 206], [20, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const check2Y = interpolate(frame, [200, 218], [20, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const check3Y = interpolate(frame, [212, 230], [20, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const exitOpacity =
    frame >= 225
      ? interpolate(frame, [225, 240], [1, 0], {extrapolateRight: 'clamp'})
      : 1;

  return (
    <AbsoluteFill style={{background: C.black}}>
      <BgImage
        src="assets/edep/LOTE909.png"
        opacity={0.28}
        overlay="rgba(204,119,34,0.05)"
      />
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translateY(${entryY}px)`,
          opacity: exitOpacity,
          padding: '0 72px',
        }}
      >
        {/* Typewriter question */}
        <div
          style={{
            opacity: questionFade,
            fontFamily: FMono,
            fontSize: 30,
            color: C.dim,
            textAlign: 'center',
            lineHeight: 1.7,
            marginBottom: 30,
            minHeight: 80,
          }}
        >
          {displayQuestion}
          <span
            style={{
              opacity: typeChars < questionText.length && frame % 30 < 15 ? 1 : 0,
              color: C.amber,
            }}
          >
            |
          </span>
        </div>

        {/* Big answer */}
        <div style={{textAlign: 'center', marginBottom: 40}}>
          <div
            style={{
              opacity: bigS1,
              transform: `translateY(${interpolate(bigS1, [0, 1], [30, 0])}px)`,
              fontFamily: FTitle,
              fontSize: 68,
              fontWeight: 700,
              color: C.text,
              lineHeight: 1.05,
            }}
          >
            ESTA ES TU
          </div>
          <div
            style={{
              opacity: bigS2,
              transform: `translateY(${interpolate(bigS2, [0, 1], [30, 0])}px)`,
            }}
          >
            <GlitchText
              text="OPORTUNIDAD."
              frame={frame}
              startFrame={175}
              color={C.amber}
              fontSize={68}
            />
          </div>
        </div>

        {/* Checklist */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            alignSelf: 'flex-start',
          }}
        >
          {[
            {label: 'Lee sin compromiso', fade: check1Fade, y: check1Y},
            {label: 'Decide sin riesgo', fade: check2Fade, y: check2Y},
            {label: 'Sin coste. Sin trampa.', fade: check3Fade, y: check3Y},
          ].map(({label, fade, y}) => (
            <div
              key={label}
              style={{
                opacity: fade,
                transform: `translateY(${y}px)`,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                fontFamily: FMono,
                fontSize: 30,
                color: C.text,
              }}
            >
              <span style={{color: C.amber, fontSize: 28, lineHeight: 1}}>✓</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── BLOQUE 5 — CTA Amazon (240f) ────────────────────────────────────────────

const Bloque5_CTAAmazon: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const redFlash = interpolate(frame, [0, 10], [0.2, 0], {extrapolateRight: 'clamp'});
  const bgScale = interpolate(frame, [0, 240], [1.1, 1.0], {extrapolateRight: 'clamp'});

  const searchFade = fadeIn(frame, 15, 15);
  const amazonSpring = spring({
    fps,
    frame: Math.max(0, frame - 35),
    config: {stiffness: 180, damping: 8},
  });

  const arrowHeight = interpolate(frame, [80, 95], [0, 40], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bookTitleFade = fadeIn(frame, 100, 20);
  const badgeFade = fadeIn(frame, 150, 15);
  const badgePulse = 1.0 + Math.sin((frame / 18) * Math.PI) * 0.012;
  const bioFade = fadeIn(frame, 190, 15);

  const endGlitch = frame >= 210 && frame < 225;
  const glitchX = endGlitch ? Math.sin(frame * 13) * 4 : 0;
  const fadeOutVal =
    frame >= 225
      ? interpolate(frame, [225, 240], [1, 0], {extrapolateRight: 'clamp'})
      : 1;

  return (
    <AbsoluteFill style={{background: C.black}}>
      <AbsoluteFill
        style={{
          background: `rgba(255,58,24,${redFlash})`,
          pointerEvents: 'none',
          zIndex: 10,
        }}
      />
      <BgImage
        src="assets/edep/portada.png"
        imgScale={bgScale}
        overlay="rgba(0,0,0,0.82)"
        vignette={false}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.95) 100%)',
          pointerEvents: 'none',
        }}
      />
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translateX(${glitchX}px)`,
          opacity: fadeOutVal,
          gap: 10,
        }}
      >
        {/* BÚSCALO EN */}
        <div
          style={{
            opacity: searchFade,
            fontFamily: FMono,
            fontSize: 30,
            color: C.dim,
            letterSpacing: '0.3em',
            marginBottom: 4,
          }}
        >
          BÚSCALO EN
        </div>

        {/* AMAZON */}
        <div
          style={{
            opacity: amazonSpring,
            transform: `translateY(${interpolate(amazonSpring, [0, 1], [50, 0])}px) scale(${interpolate(amazonSpring, [0, 1], [0.8, 1])})`,
            fontFamily: FTitle,
            fontSize: 88,
            fontWeight: 700,
            color: C.text,
            textShadow: '0 0 40px rgba(255,255,255,0.3)',
            letterSpacing: '0.05em',
            lineHeight: 1,
            marginBottom: 4,
          }}
        >
          AMAZON
        </div>

        {/* Arrow */}
        <div
          style={{
            width: 2,
            height: arrowHeight,
            background: C.amber,
            boxShadow: `0 0 8px rgba(204,119,34,0.7)`,
            marginBottom: 4,
          }}
        />

        {/* Book title */}
        <div style={{opacity: bookTitleFade, marginBottom: 18}}>
          <GlitchText
            text="EL DIOS EN LA PLACA"
            frame={frame}
            startFrame={100}
            color={C.amber}
            fontSize={40}
          />
        </div>

        {/* Urgency badge */}
        <div
          style={{
            opacity: badgeFade,
            transform: `scale(${badgePulse})`,
            fontFamily: FMono,
            fontSize: 26,
            color: C.red,
            border: `1px solid rgba(255,58,24,0.4)`,
            padding: '10px 20px',
            borderRadius: 2,
            background: 'rgba(255,58,24,0.06)',
            letterSpacing: '0.04em',
            marginBottom: 14,
          }}
        >
          GRATIS HASTA EL 24 DE ABRIL
        </div>

        {/* Link en bio */}
        <div
          style={{
            opacity: bioFade,
            fontFamily: FMono,
            fontSize: 28,
            color: C.dim,
          }}
        >
          Link en bio →
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── BLOQUE 6 — CTA Reseña (180f) ────────────────────────────────────────────

const Bloque6_CTAResena: React.FC = () => {
  const frame = useCurrentFrame();

  const entryFade = fadeIn(frame, 0, 20);
  const exitFade =
    frame >= 160
      ? interpolate(frame, [160, 180], [1, 0], {extrapolateRight: 'clamp'})
      : 1;

  const line0Fade = fadeIn(frame, 20, 28);
  const line1Fade = fadeIn(frame, 65, 18);
  const line2Fade = fadeIn(frame, 83, 18);
  const line3Fade = fadeIn(frame, 101, 18);
  const dotFade = fadeIn(frame, 135, 15);

  return (
    <AbsoluteFill style={{background: C.black}}>
      <BgImage src="assets/edep/portada.png" opacity={0.08} vignette={false} />
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          opacity: entryFade * exitFade,
          padding: '0 90px',
        }}
      >
        <div
          style={{
            opacity: line0Fade,
            fontFamily: FMono,
            fontSize: 34,
            color: C.dim,
            marginBottom: 28,
          }}
        >
          Si lo lees,
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            lineHeight: 1.7,
            marginBottom: 40,
          }}
        >
          <div style={{opacity: line1Fade, fontFamily: FMono, fontSize: 30, color: C.text}}>
            una reseña en Amazon
          </div>
          <div style={{opacity: line2Fade, fontFamily: FMono, fontSize: 30, color: C.text}}>
            es lo que más ayuda
          </div>
          <div style={{opacity: line3Fade, fontFamily: FMono, fontSize: 30, color: C.text}}>
            a que otros lo encuentren.
          </div>
        </div>

        <div style={{opacity: dotFade, color: C.amber, fontSize: 40, lineHeight: 1}}>·</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── BLOQUE 7 — Logo final (60f) ─────────────────────────────────────────────

const Bloque7_LogoFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoSpring = spring({
    fps,
    frame: Math.max(0, frame - 10),
    config: {damping: 14, stiffness: 100},
  });
  const authorFade = fadeIn(frame, 30, 15);
  const finalFade =
    frame >= 50
      ? interpolate(frame, [50, 60], [1, 0], {extrapolateRight: 'clamp'})
      : 1;
  const glowPulse = 0.5 + Math.sin((frame / 25) * Math.PI) * 0.2;

  return (
    <AbsoluteFill style={{background: C.black}}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: finalFade,
          gap: 16,
        }}
      >
        <div
          style={{
            opacity: logoSpring,
            transform: `scale(${interpolate(logoSpring, [0, 1], [0.8, 1])})`,
            fontFamily: FTitle,
            fontSize: 52,
            fontWeight: 700,
            color: C.text,
            textShadow: `0 0 40px rgba(204,119,34,${glowPulse})`,
            letterSpacing: '0.02em',
            textAlign: 'center',
            lineHeight: 1.2,
          }}
        >
          EL DIOS{'\n'}EN LA PLACA
        </div>

        <div
          style={{
            opacity: authorFade,
            fontFamily: FMono,
            fontSize: 26,
            color: C.dim,
            letterSpacing: '0.3em',
          }}
        >
          Israel Zamora Tejero
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── MAIN COMPOSITION ─────────────────────────────────────────────────────────

export const Video_Dia20: React.FC = () => {
  const frame = useCurrentFrame();

  const globalGlitch = frame % 89 < 4 && frame < 1110;
  const glitchOffset = globalGlitch ? Math.sin(frame * 17) * 3 : 0;

  const particleOpacity = (() => {
    if (frame < 180) return 0.6;
    if (frame < 390) return 0.4;
    if (frame < 630) return 0.4;
    if (frame < 870) return 0.8;
    if (frame < 1110) return 0.5;
    return 0.2;
  })();

  return (
    <AbsoluteFill
      style={{
        background: C.black,
        overflow: 'hidden',
        transform: `translateX(${glitchOffset}px)`,
      }}
    >
      <AbsoluteFill style={{opacity: particleOpacity, pointerEvents: 'none', zIndex: 1}}>
        <BioParticles width={1080} height={1920} />
      </AbsoluteFill>

      <ScanLines />

      <Series>
        <Series.Sequence durationInFrames={45}>
          <Bloque0_Flash />
        </Series.Sequence>
        <Series.Sequence durationInFrames={135}>
          <Bloque1_Hook />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <Bloque2_Titulo />
        </Series.Sequence>
        <Series.Sequence durationInFrames={240}>
          <Bloque3_Fechas />
        </Series.Sequence>
        <Series.Sequence durationInFrames={240}>
          <Bloque4_SinCondiciones />
        </Series.Sequence>
        <Series.Sequence durationInFrames={240}>
          <Bloque5_CTAAmazon />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180}>
          <Bloque6_CTAResena />
        </Series.Sequence>
        <Series.Sequence durationInFrames={60}>
          <Bloque7_LogoFinal />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
