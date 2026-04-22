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
import {EyeWipe} from '../components/EyeWipe';
import {AmberGlow} from '../components/AmberGlow';

if (typeof document !== 'undefined') {
  const fontId = 'dia22-font-face';
  if (!document.getElementById(fontId)) {
    const style = document.createElement('style');
    style.id = fontId;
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
  const gfId = 'dia22-google-fonts';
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
  ivory: '#f0e6d3',
  darkBrown: '#9a7040',   // was #4a3520 — invisible on black
};

const FTitle = 'Conthrax, monospace';
const FMono = "'Space Mono', monospace";

// Fade in only
const fi = (frame: number, start: number, dur = 20) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

// Fade in → hold → fade out in one call
const fifo = (frame: number, inStart: number, inDur: number, outStart: number, outDur: number) => {
  const inOp = interpolate(frame, [inStart, inStart + inDur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outOp = interpolate(frame, [outStart, outStart + outDur], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return Math.min(inOp, outOp);
};

interface BgProps {
  src: string;
  scale?: number;
  opacity?: number;
  overlay?: string;
  vignette?: boolean;
}

const Bg: React.FC<BgProps> = ({src, scale = 1, opacity = 1, overlay, vignette = true}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${staticFile(src)})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transform: `scale(${scale})`,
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
            'radial-gradient(ellipse 60% 70% at center, transparent 0%, rgba(0,0,0,0.95) 100%)',
        }}
      />
    )}
    {overlay && <div style={{position: 'absolute', inset: 0, background: overlay}} />}
  </AbsoluteFill>
);

// ─── BLOQUE 0 — El Silencio Inicial (local 0–119) ────────────────────────────
// 120f = 4s

const Bloque0_Silencio: React.FC = () => {
  const frame = useCurrentFrame();

  const bgScale = interpolate(frame, [0, 120], [1.15, 1.05], {extrapolateRight: 'clamp'});
  const bgOpacity = interpolate(frame, [0, 40], [0, 0.35], {extrapolateRight: 'clamp'});

  // Text appears at f65, fades out at f105
  const textOpacity = (() => {
    if (frame < 65) return 0;
    if (frame >= 105) return interpolate(frame, [105, 120], [0.9, 0], {extrapolateRight: 'clamp'});
    return interpolate(frame, [65, 100], [0, 0.9], {extrapolateRight: 'clamp'});
  })();

  return (
    <AbsoluteFill style={{background: C.black}}>
      <Bg src="assets/edep/LOTE909.png" scale={bgScale} opacity={bgOpacity} />
      <AbsoluteFill
        style={{display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: textOpacity}}
      >
        <p
          style={{
            fontFamily: FMono,
            fontSize: 40,         // was 18 — too small on mobile
            color: C.darkBrown,
            letterSpacing: '0.06em',
            textAlign: 'center',
            lineHeight: 1.7,
            margin: 0,
            padding: '0 80px',
          }}
        >
          Hay algo que no te han contado
          <br />
          sobre el futuro de la tecnología.
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── BLOQUE 1 — La Pregunta (local 0–209) ────────────────────────────────────
// 210f = 7s  ← trimmed 30f (moved to B3)

const Bloque1_Pregunta: React.FC = () => {
  const frame = useCurrentFrame();

  const bgScale = interpolate(frame, [0, 192], [1.05, 1.1], {extrapolateRight: 'clamp'});

  // Oleadas staggered — earlier to fit 210f
  const op1 = fi(frame, 15, 25);
  const op2 = fi(frame, 65, 25);
  const op3 = fi(frame, 115, 35);

  // Glitch at local 172–178
  const isGlitch = frame >= 172 && frame < 178;

  // Exit: zoom burst + text fade
  const exitBgScale =
    frame >= 192
      ? interpolate(frame, [192, 210], [1.1, 1.18], {extrapolateRight: 'clamp'})
      : bgScale;

  const textFade =
    frame >= 196 ? interpolate(frame, [196, 210], [1, 0], {extrapolateRight: 'clamp'}) : 1;

  const lineBase: React.CSSProperties = {
    fontFamily: FTitle,
    fontSize: 64,             // was 52 — too small on mobile
    fontWeight: 700,
    color: C.amber,
    textAlign: 'center',
    lineHeight: 1.25,
    textShadow: '0 0 30px rgba(204,119,34,0.4)',
    padding: '0 60px',
  };

  return (
    <AbsoluteFill style={{background: C.black}}>
      <Bg src="assets/edep/LOTE909.png" scale={exitBgScale} opacity={0.22} overlay="rgba(0,0,0,0.88)" />
      <AmberGlow intensity={0.8} positionY="50%" />
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          opacity: textFade,
        }}
      >
        <div style={{opacity: op1, ...lineBase}}>¿Qué te queda de ti mismo</div>
        <div style={{opacity: op2, ...lineBase}}>cuando algo te necesita</div>

        <div style={{opacity: op3, textAlign: 'center', padding: '0 60px'}}>
          <div style={lineBase}>más de lo que tú</div>
          {isGlitch ? (
            <GlitchText
              text="te necesitas a ti mismo?"
              frame={frame}
              startFrame={172}
              color={C.ivory}
              fontSize={64}
              ghostColorLeft={C.amber}
              ghostColorRight={C.ivory}
            />
          ) : (
            <div
              style={{
                fontFamily: FTitle,
                fontSize: 64,
                fontWeight: 700,
                color: C.ivory,
                textShadow: '0 0 50px rgba(240,230,211,0.3)',
                textAlign: 'center',
              }}
            >
              te necesitas a ti mismo?
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── BLOQUE 2 — La Respuesta Incómoda (local 0–239) ──────────────────────────
// 240f = 8s
// Lines 1–3 fade OUT before lines 4–5 enter — no wall of text

const Bloque2_Respuesta: React.FC = () => {
  const frame = useCurrentFrame();

  // Flicker at local 205–220
  const flickerOpacity = (() => {
    if (frame >= 205 && frame < 210) {
      if (frame >= 207 && frame < 209) return 0.25;
      return 0.15;
    }
    if (frame >= 212 && frame < 215) return 0.18;
    return 0.25;
  })();

  const isFlicker = frame >= 205 && frame < 220;
  const bgScale = interpolate(frame, [0, 240], [1.18, 1.22], {extrapolateRight: 'clamp'});
  const bgOpacity = fi(frame, 0, 30) * (isFlicker ? flickerOpacity : 0.25);

  const scanlineIntensity = isFlicker
    ? interpolate(frame, [205, 212, 220], [0.04, 0.12, 0.04], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0.04;

  // Lines 1–3: fade in early, fade OUT before lines 4–5 enter
  const op1 = fifo(frame, 15, 20, 130, 18);
  const op2 = fifo(frame, 55, 20, 132, 18);
  const op3 = fifo(frame, 95, 20, 134, 18);

  const op4 = fi(frame, 155, 35);   // "Era un técnico..." — big reveal
  const op5 = fi(frame, 185, 20);   // "Solo quería cobrar..." — last punch

  const isGlitch5 = frame >= 185 && frame < 190;

  const exitFade =
    frame >= 222 ? interpolate(frame, [222, 240], [1, 0], {extrapolateRight: 'clamp'}) : 1;

  const monoLine: React.CSSProperties = {
    fontFamily: FMono,
    fontSize: 38,             // was 20 — too small on mobile
    color: C.darkBrown,
    letterSpacing: '0.08em',
    textAlign: 'center',
  };

  return (
    <AbsoluteFill style={{background: C.black}}>
      <Bg
        src="assets/edep/CAPITULO 9.png"
        scale={bgScale}
        opacity={bgOpacity}
        overlay="rgba(0,0,0,0.82)"
      />

      {/* Scanlines — intensify during flicker */}
      <AbsoluteFill style={{pointerEvents: 'none', zIndex: 50}}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,${scanlineIntensity}) 3px, rgba(0,0,0,${scanlineIntensity}) 4px)`,
          }}
        />
      </AbsoluteFill>

      <AmberGlow intensity={0.6} positionY="60%" />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 80px',
          gap: 22,
          opacity: exitFade,
        }}
      >
        <div style={{opacity: op1, ...monoLine}}>Kaelo lo descubrió</div>
        <div style={{opacity: op2, ...monoLine}}>en el Sector 9.</div>

        <div style={{opacity: op3, ...monoLine}}>
          A{' '}
          <span style={{color: C.amber, textShadow: '0 0 20px rgba(204,119,34,0.6)'}}>
            455 metros
          </span>
          {' '}bajo el nivel del mar.
        </div>

        {/* Big reveal — clean stage (lines 1–3 gone) */}
        <div
          style={{
            opacity: op4,
            fontFamily: FTitle,
            fontSize: 54,         // was 38
            fontWeight: 700,
            color: C.ivory,
            textAlign: 'center',
            marginTop: 8,
          }}
        >
          Era un técnico de mantenimiento.
        </div>

        <div style={{opacity: op5, textAlign: 'center'}}>
          {isGlitch5 ? (
            <GlitchText
              text="Solo quería cobrar su cheque."
              frame={frame}
              startFrame={185}
              color={C.amber}
              fontSize={54}
              ghostColorLeft={C.amber}
              ghostColorRight={C.ivory}
            />
          ) : (
            <div
              style={{
                fontFamily: FTitle,
                fontSize: 54,       // was 38
                fontWeight: 700,
                color: C.amber,
                textShadow: '0 0 30px rgba(204,119,34,0.5)',
                textAlign: 'center',
              }}
            >
              Solo quería cobrar su cheque.
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── BLOQUE 3 — El Personaje (local 0–239) ───────────────────────────────────
// 240f = 8s  ← gained 30f from B1 — botas now have time to breathe

const Bloque3_Personaje: React.FC = () => {
  const frame = useCurrentFrame();

  const bgOpacity = fi(frame, 0, 25) * 0.3;
  const bgScale = interpolate(frame, [0, 240], [1.22, 1.15], {extrapolateRight: 'clamp'});

  const op1 = fi(frame, 15, 30);
  const op2 = fi(frame, 100, 30);
  const op4 = fi(frame, 158, 22);   // botas — appears at 5.3s local, visible ~2s before EyeWipe

  // EyeWipe closing at local 218–237
  const eyeCloseProgress = interpolate(frame, [218, 237], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const contentFade =
    frame >= 215 ? interpolate(frame, [215, 237], [1, 0], {extrapolateRight: 'clamp'}) : 1;

  return (
    <AbsoluteFill style={{background: C.black}}>
      <Bg src="assets/edep/KAELO.png" scale={bgScale} opacity={bgOpacity} overlay="rgba(204,119,34,0.06)" />
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 80px',
          gap: 32,
          opacity: contentFade,
        }}
      >
        {/* "Encontró algo..." */}
        <div
          style={{
            opacity: op1,
            fontFamily: FMono,
            fontSize: 36,         // was 19
            color: C.darkBrown,
            lineHeight: 1.8,
            textAlign: 'center',
          }}
        >
          Encontró algo que no debería
          <br />
          haber encontrado.
        </div>

        {/* "Y se lo llevó a casa." — no glow, weight = silence */}
        <div
          style={{
            opacity: op2,
            fontFamily: FTitle,
            fontSize: 56,         // was 46
            fontWeight: 700,
            color: C.ivory,
            textAlign: 'center',
          }}
        >
          Y se lo llevó a casa.
        </div>

        {/* Botas amarillas — the emotional punch */}
        <div style={{opacity: op4, textAlign: 'center', lineHeight: 1.8}}>
          <div
            style={{
              fontFamily: FMono,
              fontSize: 34,       // was 17
              color: C.darkBrown,
            }}
          >
            Lo último humano que le quedó
          </div>
          <div
            style={{
              fontFamily: FMono,
              fontSize: 34,
              color: C.amber,
              letterSpacing: '0.05em',
              textShadow: '0 0 25px rgba(204,119,34,0.5)',
            }}
          >
            fueron sus botas amarillas.
          </div>
        </div>
      </AbsoluteFill>

      <EyeWipe progress={eyeCloseProgress} direction="closing" />
    </AbsoluteFill>
  );
};

// ─── BLOQUE 4 — La Revelación (local 0–209) ──────────────────────────────────
// 210f = 7s

const Bloque4_Revelacion: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const eyeOpenProgress = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bgOpacity = interpolate(frame, [0, 25], [0, 0.4], {extrapolateRight: 'clamp'});
  const bgScale = interpolate(frame, [0, 210], [1.0, 1.04], {extrapolateRight: 'clamp'});

  const titleSpring = spring({
    fps,
    frame: Math.max(0, frame - 25),
    config: {damping: 18, stiffness: 80},
  });

  const glowPulse = 0.7 + Math.sin((frame / 25) * Math.PI) * 0.3;
  const breathe = 1 + Math.sin((frame / 45) * Math.PI) * 0.008;

  // Most intense glitch of the video: local 50–62
  const isGlitch = frame >= 50 && frame < 62;

  const authorFade = fi(frame, 80, 20);
  const lineWidth = interpolate(frame, [110, 130], [0, 160], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Description moved earlier for more read time
  const descFade = fi(frame, 130, 25);

  const exitFade =
    frame >= 190 ? interpolate(frame, [190, 210], [1, 0], {extrapolateRight: 'clamp'}) : 1;

  return (
    <AbsoluteFill style={{background: C.black}}>
      <Bg
        src="assets/edep/portada.png"
        scale={bgScale}
        opacity={bgOpacity}
        overlay="rgba(0,0,0,0.75)"
        vignette={false}
      />
      <AbsoluteFill style={{background: 'rgba(204,119,34,0.08)', pointerEvents: 'none'}} />

      <AmberGlow intensity={1.5} positionY="45%" />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 60px',
          gap: 16,
          opacity: exitFade,
        }}
      >
        <div
          style={{
            opacity: authorFade,
            fontFamily: FMono,
            fontSize: 26,         // was 14
            color: C.darkBrown,
            letterSpacing: '0.3em',
          }}
        >
          Israel Zamora Tejero
        </div>

        <div
          style={{
            width: lineWidth,
            height: 1,
            background: `linear-gradient(90deg, transparent, ${C.amber}, transparent)`,
          }}
        />

        {/* Title breathes + glitches once */}
        <div
          style={{
            opacity: titleSpring,
            transform: `translateY(${interpolate(titleSpring, [0, 1], [30, 0])}px) scale(${breathe})`,
            textAlign: 'center',
          }}
        >
          {isGlitch ? (
            <GlitchText
              text="EL DIOS EN LA PLACA"
              frame={frame}
              startFrame={50}
              color={C.amber}
              fontSize={72}
              ghostColorLeft={C.amber}
              ghostColorRight={C.ivory}
            />
          ) : (
            <div
              style={{
                fontFamily: FTitle,
                fontSize: 72,
                fontWeight: 700,
                color: C.amber,
                textShadow: `0 0 60px rgba(204,119,34,${glowPulse * 0.9}), 0 0 120px rgba(204,119,34,${glowPulse * 0.4})`,
                letterSpacing: '0.02em',
              }}
            >
              EL DIOS EN LA PLACA
            </div>
          )}
        </div>

        {/* Description */}
        <div
          style={{
            opacity: descFade,
            fontFamily: FMono,
            fontSize: 32,         // was 16
            textAlign: 'center',
            lineHeight: 1.7,
          }}
        >
          <div style={{color: C.darkBrown}}>Una novela de ciencia ficción</div>
          <div style={{color: C.ivory}}>sobre lo que nos hace humanos.</div>
        </div>
      </AbsoluteFill>

      <EyeWipe progress={eyeOpenProgress} direction="opening" />
    </AbsoluteFill>
  );
};

// ─── BLOQUE 5 — CTA + Reseña (local 0–119) ───────────────────────────────────
// 120f = 4s

const Bloque5_CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const ctaSpring = spring({
    fps,
    frame: Math.max(0, frame - 5),   // earlier entry
    config: {damping: 18, stiffness: 100},
  });

  const sepWidth = interpolate(frame, [30, 50], [0, 80], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const resenaFade = fi(frame, 45, 20);  // was 60 — more read time

  const exitFade =
    frame >= 105 ? interpolate(frame, [105, 120], [1, 0], {extrapolateRight: 'clamp'}) : 1;

  return (
    <AbsoluteFill style={{background: C.black}}>
      <Bg src="assets/edep/portada.png" opacity={0.15} overlay="rgba(0,0,0,0.85)" vignette={false} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 80px',
          gap: 20,
          opacity: exitFade,
        }}
      >
        <div
          style={{
            opacity: ctaSpring,
            transform: `translateY(${interpolate(ctaSpring, [0, 1], [30, 0])}px)`,
            textAlign: 'center',
          }}
        >
          <div
            style={{fontFamily: FTitle, fontSize: 52, fontWeight: 700, color: C.ivory}}  // was 44
          >
            Gratis en Amazon
          </div>
          <div
            style={{
              fontFamily: FTitle,
              fontSize: 52,       // was 44
              fontWeight: 700,
              color: C.amber,
              textShadow: '0 0 30px rgba(204,119,34,0.5)',
            }}
          >
            hasta el 24 de abril.
          </div>
        </div>

        <div style={{width: sepWidth, height: 1, background: 'rgba(204,119,34,0.4)'}} />

        {/* Reseña — now has ~60f = 2s to be read */}
        <div
          style={{
            opacity: resenaFade,
            fontFamily: FMono,
            fontSize: 32,         // was 15
            textAlign: 'center',
            lineHeight: 1.8,
          }}
        >
          <div style={{color: C.darkBrown}}>Si te gusta,</div>
          <div style={{color: C.ivory}}>una reseña en Amazon</div>
          <div style={{color: C.amber}}>es lo que más nos ayuda.</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── BLOQUE 6 — Logo Final (local 0–59) ──────────────────────────────────────
// 60f = 2s

const Bloque6_Logo: React.FC = () => {
  const frame = useCurrentFrame();

  const glowPulse = 0.5 + Math.sin((frame / 40) * Math.PI) * 0.2;
  const titleFade = fi(frame, 5, 22);
  const urlFade = fi(frame, 22, 12);

  const exitFade =
    frame >= 48 ? interpolate(frame, [48, 59], [1, 0], {extrapolateRight: 'clamp'}) : 1;

  return (
    <AbsoluteFill style={{background: C.black}}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          opacity: exitFade,
        }}
      >
        <div
          style={{
            opacity: titleFade,
            fontFamily: FTitle,
            fontSize: 52,
            fontWeight: 700,
            color: C.amber,
            textShadow: `0 0 40px rgba(204,119,34,${glowPulse})`,
            textAlign: 'center',
            lineHeight: 1.2,
          }}
        >
          EL DIOS EN LA PLACA
        </div>
        <div
          style={{
            opacity: urlFade,
            fontFamily: FMono,
            fontSize: 24,         // was 12
            color: C.darkBrown,
            letterSpacing: '0.12em',
          }}
        >
          amazon.com · El Dios en la Placa
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── MAIN COMPOSITION ─────────────────────────────────────────────────────────
// Frame distribution: 120 + 210 + 240 + 240 + 210 + 120 + 60 = 1200

export const Video_Dia22: React.FC = () => {
  const frame = useCurrentFrame();

  const globalGlitch = frame % 113 < 3 && frame > 120 && frame < 1020;
  const glitchX = globalGlitch ? Math.sin(frame * 23) * 2 : 0;

  const particleOpacity = (() => {
    if (frame < 120) return 0.08;
    if (frame < 810) return 0.05;   // B4 starts at 810 (120+210+240+240)
    if (frame < 1020) return 0.35;
    return 0.05;
  })();

  // B2 flicker: B2 starts at 330 (120+210), local 205 = global 535
  const isBloque2Flicker = frame >= 535 && frame < 550;
  const scanlineIntensity = globalGlitch || isBloque2Flicker ? 0.12 : 0.04;
  const scanlineOffsetY = (frame * 2) % 4;

  return (
    <AbsoluteFill
      style={{background: C.black, overflow: 'hidden', transform: `translateX(${glitchX}px)`}}
    >
      <AbsoluteFill style={{pointerEvents: 'none', zIndex: 999}}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,${scanlineIntensity}) 3px, rgba(0,0,0,${scanlineIntensity}) 4px)`,
            backgroundPositionY: `${scanlineOffsetY}px`,
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill style={{opacity: particleOpacity, pointerEvents: 'none', zIndex: 1}}>
        <BioParticles width={1080} height={1920} />
      </AbsoluteFill>

      <Series>
        <Series.Sequence durationInFrames={120}>
          <Bloque0_Silencio />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <Bloque1_Pregunta />
        </Series.Sequence>
        <Series.Sequence durationInFrames={240}>
          <Bloque2_Respuesta />
        </Series.Sequence>
        <Series.Sequence durationInFrames={240}>
          <Bloque3_Personaje />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <Bloque4_Revelacion />
        </Series.Sequence>
        <Series.Sequence durationInFrames={120}>
          <Bloque5_CTA />
        </Series.Sequence>
        <Series.Sequence durationInFrames={60}>
          <Bloque6_Logo />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
