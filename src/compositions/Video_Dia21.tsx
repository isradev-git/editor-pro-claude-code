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
import {DataRain} from '../components/DataRain';
import {EyeWipe} from '../components/EyeWipe';

// ─── Fonts ────────────────────────────────────────────────────────────────────
if (typeof document !== 'undefined') {
  const fontId = 'dia21-conthrax';
  if (!document.getElementById(fontId)) {
    const s = document.createElement('style');
    s.id = fontId;
    s.textContent = `@font-face {
      font-family: 'Conthrax';
      src: url('${staticFile('assets/edep/Conthrax-SemiBold.otf')}') format('opentype');
      font-weight: 600; font-style: normal;
    }`;
    document.head.appendChild(s);
  }
  const gfId = 'dia21-spacemono';
  if (!document.getElementById(gfId)) {
    const l = document.createElement('link');
    l.id = gfId;
    l.href = 'https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap';
    l.rel = 'stylesheet';
    document.head.appendChild(l);
  }
}

// ─── Design tokens ────────────────────────────────────────────────────────────
const C = {
  bg:    '#000000',
  amber: '#cc7722',          // ← color principal (antes verde)
  red:   '#ff3a18',
  text:  '#e8e8d0',
  dim:   '#6b6b5a',
  gold:  '#f0b429',
};
// rgba del amber para glows
const AMBER_GLOW   = 'rgba(204,119,34,';
const RED_GLOW     = 'rgba(255,58,24,';

const FT = 'Conthrax, monospace';
const FM = "'Space Mono', monospace";

// Tamaños para móvil: canvas 1080px, pantalla ~390px → escala 0.36
// 48px → ~17px en móvil (cómodo para leer)
// 32px → ~12px en móvil (ok para labels/meta)
const S = {
  label: 32,
  body:  48,
  emph:  60,
  sub:   40,
  title: 88,
  mega:  120,
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fi = (f: number, start: number, dur = 20) =>
  interpolate(f, [start, start + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const fo = (f: number, start: number, dur = 20) =>
  interpolate(f, [start, start + dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// Fondo negro garantizado — PRIMER hijo de cada bloque para evitar flash blanco en cuts de Series
const BlackBase: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}} />
);

// ─── Background con Ken Burns ─────────────────────────────────────────────────
const Bg: React.FC<{src: string; kb0?: number; kb1?: number; ov?: string; op?: number}> = (
  {src, kb0 = 1.0, kb1 = 1.05, ov = 'rgba(0,0,0,0.84)', op = 1}
) => {
  const f = useCurrentFrame();
  const {durationInFrames: dur} = useVideoConfig();
  const sc = interpolate(f, [0, dur], [kb0, kb1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: op}}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url(${staticFile(src)})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        transform: `scale(${sc})`, transformOrigin: 'center',
      }} />
      <div style={{position: 'absolute', inset: 0, background: ov}} />
    </AbsoluteFill>
  );
};

// ─── BLOQUE 0 · 90f · 3s ─────────────────────────────────────────────────────
// "2022." spring → hold 2s → "Esto ya ocurrió." → zoom exit sin color
const Bloque0: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const yS    = spring({fps, frame: f, config: {stiffness: 300, damping: 6}});
  const yScale = interpolate(yS, [0, 1], [0, 1]);
  // "Esto ya ocurrió." aparece en f30, hold 60f = 2s antes de exit ✓
  const subOp  = fi(f, 30, 18);
  // Zoom exit: solo escala, sin ningún color — no produce flash blanco
  const exitSc = interpolate(f, [76, 90], [1.0, 1.05], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rgb    = interpolate(f, [0, 18], [10, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // Cut a negro en último frame — nunca a blanco
  const cutOp  = f >= 89 ? 0 : 1;

  return (
    <AbsoluteFill style={{background: C.bg}}>
      <AbsoluteFill style={{transform: `scale(${exitSc})`, transformOrigin: 'center', opacity: cutOp}}>
        <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 40}}>
          {/* 2022. */}
          <div style={{transform: `scale(${yScale})`, position: 'relative', display: 'inline-block'}}>
            {rgb > 0 && <>
              <span style={{fontFamily: FT, fontSize: 140, fontWeight: 700, color: '#ff0000', opacity: 0.45, position: 'absolute', transform: `translateX(${rgb}px)`, userSelect: 'none', whiteSpace: 'nowrap'}}>2022.</span>
              <span style={{fontFamily: FT, fontSize: 140, fontWeight: 700, color: '#f5d080', opacity: 0.45, position: 'absolute', transform: `translateX(${-rgb}px)`, userSelect: 'none', whiteSpace: 'nowrap'}}>2022.</span>
            </>}
            <span style={{fontFamily: FT, fontSize: 140, fontWeight: 700, color: C.text, position: 'relative', display: 'inline-block', whiteSpace: 'nowrap'}}>
              {f > 18
                ? <GlitchText text="2022." frame={f} startFrame={0} color={C.text} fontSize={140} fontFamily={FT} />
                : '2022.'}
            </span>
          </div>
          {/* Esto ya ocurrió. — 44px → ~16px móvil, hold completo ✓ */}
          <div style={{opacity: subOp, fontFamily: FM, fontSize: 44, color: C.amber, letterSpacing: '0.15em'}}>
            Esto ya ocurrió.
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── BLOQUE 1 · 360f · 12s ───────────────────────────────────────────────────
// 3 beats de 120f cada uno — pantalla limpia por beat
//
// Beat 1 (f 0–120):   "Neuronas humanas / en una placa de Petri."
//   fade in f15 → totalmente visible f35 → hold 65f = 2.2s → fade out f100–120
//
// Beat 2 (f 120–240): "Les pusieron el Pong."
//   spring f122 → visible f140 → hold 82f = 2.7s → fade out f222–240
//
// Beat 3 (f 240–360): "Aprendieron a jugar." (CYAN, enorme)
//   spring f242 → visible f260 → hold 100f = 3.3s hasta final del bloque ✓
const Bloque1: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Beat 1
  const b1op = fi(f, 15, 20) * fo(f, 100, 20);

  // Beat 2
  const b2sp = spring({fps, frame: f - 122, config: {stiffness: 160, damping: 16}});
  const b2y  = interpolate(b2sp, [0, 1], [50, 0]);
  const b2op = b2sp * fo(f, 222, 18);

  // Beat 3
  const b3sp = spring({fps, frame: f - 242, config: {stiffness: 160, damping: 14}});
  const b3y  = interpolate(b3sp, [0, 1], [50, 0]);

  return (
    <AbsoluteFill>
      <BlackBase />
      <Bg src="assets/edep/PROLOGO.png" kb0={1.0} kb1={1.05} ov="rgba(0,0,0,0.86)" />
      <AbsoluteFill style={{background: 'rgba(240,180,41,0.025)', pointerEvents: 'none'}} />
      <DataRain opacity={0.035} />

      {/* Beat 1 — setup científico */}
      <AbsoluteFill style={{
        opacity: b1op, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '0 80px',
      }}>
        <div style={{fontFamily: FM, fontSize: S.label, color: C.dim, letterSpacing: '0.14em', marginBottom: 48}}>
          DISHBRAIN · 2022
        </div>
        <div style={{fontFamily: FM, fontSize: S.body, color: C.text, lineHeight: 1.6, marginBottom: 16}}>
          Neuronas humanas
        </div>
        <div style={{fontFamily: FM, fontSize: S.body, color: C.text, lineHeight: 1.6}}>
          en una placa de Petri.
        </div>
      </AbsoluteFill>

      {/* Beat 2 — el experimento */}
      {f >= 120 && (
        <AbsoluteFill style={{
          opacity: b2op, transform: `translateY(${b2y}px)`,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: '0 80px', textAlign: 'center',
        }}>
          <div style={{fontFamily: FM, fontSize: S.emph, fontWeight: 700, color: C.text, lineHeight: 1.45}}>
            Les pusieron
          </div>
          <div style={{fontFamily: FM, fontSize: S.emph, fontWeight: 700, color: C.text, lineHeight: 1.45}}>
            el Pong.
          </div>
        </AbsoluteFill>
      )}

      {/* Beat 3 — CYAN, el payoff */}
      {f >= 240 && (
        <AbsoluteFill style={{
          opacity: b3sp, transform: `translateY(${b3y}px)`,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: '0 80px', textAlign: 'center',
        }}>
          <div style={{fontFamily: FM, fontSize: S.label, color: C.dim, letterSpacing: '0.12em', marginBottom: 44}}>
            En 5 minutos...
          </div>
          <div style={{fontFamily: FM, fontSize: 68, fontWeight: 700, color: C.gold, textShadow: '0 0 40px rgba(240,180,41,0.7)', lineHeight: 1.35}}>
            aprendieron
          </div>
          <div style={{fontFamily: FM, fontSize: 68, fontWeight: 700, color: C.gold, textShadow: '0 0 40px rgba(240,180,41,0.7)', lineHeight: 1.35}}>
            a jugar.
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ─── BLOQUE 2 · 240f · 8s ────────────────────────────────────────────────────
// Una card por pantalla — 80f cada una (2.7s)
//
// Card 1 (f 0–80):   slide in f10 → visible f25 → hold 45f = 1.5s → slide out f70–80
// Card 2 (f 80–160): slide in f82 → visible f97 → hold 53f = 1.8s → slide out f150–160
// Card 3 (f 160–240): slide in f162 → visible f178 → hold 62f = 2.1s hasta final ✓
interface CardData {
  title: string; sub: string; titleColor: string; accentColor: string;
  enterF: number; dir: 'left' | 'right'; exitF?: number;
}

const SingleCard: React.FC<CardData> = ({title, sub, titleColor, accentColor, enterF, dir, exitF}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sp = spring({fps, frame: f - enterF, config: {damping: 18, stiffness: 140}});
  const slideX = interpolate(sp, [0, 1], [dir === 'right' ? 90 : -90, 0]);
  const opacity = sp * (exitF !== undefined ? fo(f, exitF, 10) : 1);
  const accentRGB = accentColor === C.gold ? '240,180,41' : '204,119,34';
  return (
    <div style={{
      transform: `translateX(${slideX}px)`, opacity,
      display: 'flex', alignItems: 'stretch',
      border: `1px solid rgba(${accentRGB},0.28)`,
      background: 'rgba(0,0,0,0.68)', borderRadius: 4, overflow: 'hidden',
    }}>
      <div style={{width: 4, background: accentColor, flexShrink: 0}} />
      <div style={{padding: '32px 36px'}}>
        <div style={{fontFamily: FT, fontSize: 56, color: titleColor, textShadow: `0 0 24px ${accentColor}80`, lineHeight: 1.1}}>
          {title}
        </div>
        <div style={{fontFamily: FM, fontSize: S.sub, color: C.dim, marginTop: 14, lineHeight: 1.45}}>
          {sub}
        </div>
      </div>
    </div>
  );
};

const Bloque2: React.FC = () => {
  const f = useCurrentFrame();
  const glitch = f >= 210 && f < 220;
  const shX = glitch ? Math.sin(f * 17) * 4 : 0;
  return (
    <AbsoluteFill style={{transform: `translateX(${shX}px)`}}>
      <BlackBase />
      <Bg src="assets/edep/LOTE909.png" kb0={1.05} kb1={1.05} ov="rgba(0,0,0,0.82)" />
      <AbsoluteFill style={{background: `${AMBER_GLOW}0.03)`, pointerEvents: 'none'}} />
      <DataRain opacity={0.06} />
      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 64px'}}>
        {f < 80 && (
          <SingleCard title="TEJIDO VIVO" sub="adaptándose sin instrucciones" titleColor={C.gold} accentColor={C.gold} enterF={10} dir="right" exitF={70} />
        )}
        {f >= 80 && f < 160 && (
          <SingleCard title="LA COMPUTACIÓN" sub="ya no es solo silicio" titleColor={C.amber} accentColor={C.amber} enterF={82} dir="left" exitF={150} />
        )}
        {f >= 160 && (
          <SingleCard title="EL SIGUIENTE PASO" sub="es biológico. Ya está ocurriendo." titleColor={C.amber} accentColor={C.amber} enterF={162} dir="right" />
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── BLOQUE 3 · 270f · 9s ────────────────────────────────────────────────────
// Fragmentos se acumulan — hold mínimo 50f (1.7s) entre cada uno
//
// f10  → "¿Qué pasa..."              visible f30  → hold 52f antes de siguiente
// f82  → "cuando lo que cultivas"    visible f100 → hold 50f antes de siguiente
// f150 → "en un laboratorio..."      visible f168 → hold 42f antes del punch
// f210 → "decide que no quiere morir?"  visible f228 → hold 22f antes sub-texto
// f230 → sub-texto                   visible f248 → hold 5f antes eye-close
// f252 → eye cierra (negro) — SIN flash blanco ✓
const Bloque3: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const f1op = fi(f, 10, 20);
  const f2op = fi(f, 82, 20);
  const f3op = fi(f, 150, 20);

  const f4sp     = spring({fps, frame: f - 210, config: {damping: 12, stiffness: 80}});
  const f4chroma = interpolate(f, [210, 228], [14, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const subOp    = fi(f, 238, 18);
  // EyeWipe cierra a negro — no hay flash blanco porque va transparent→#000000
  const eyeClose = interpolate(f, [252, 270], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <BlackBase />
      <Bg src="assets/edep/portada.png" kb0={1.0} kb1={1.03} ov="rgba(0,0,0,0.89)" />

      <AbsoluteFill style={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '0 76px', textAlign: 'center', gap: 22,
      }}>
        <div style={{opacity: f1op, fontFamily: FT, fontSize: S.emph, color: C.text}}>
          ¿Qué pasa...
        </div>
        <div style={{opacity: f2op, fontFamily: FT, fontSize: 54, color: C.text, lineHeight: 1.25}}>
          cuando lo que cultivas
        </div>
        <div style={{opacity: f3op, fontFamily: FT, fontSize: 54, color: C.text, lineHeight: 1.25, marginBottom: 8}}>
          en un laboratorio...
        </div>

        {f4sp > 0.04 && (
          <div style={{position: 'relative'}}>
            {f4chroma > 0 && <>
              <span style={{fontFamily: FT, fontSize: 54, color: '#ff0000', opacity: 0.45, position: 'absolute', left: 0, top: 0, transform: `translateX(${-f4chroma}px)`, userSelect: 'none', whiteSpace: 'nowrap'}}>
                decide que no quiere morir?
              </span>
              <span style={{fontFamily: FT, fontSize: 54, color: '#f5d080', opacity: 0.45, position: 'absolute', left: 0, top: 0, transform: `translateX(${f4chroma}px)`, userSelect: 'none', whiteSpace: 'nowrap'}}>
                decide que no quiere morir?
              </span>
            </>}
            <GlitchText text="decide que no quiere morir?" frame={f} startFrame={210} color={C.red} fontSize={54} fontFamily={FT} />
          </div>
        )}

        <div style={{opacity: subOp, fontFamily: FM, fontSize: S.sub, color: C.dim, letterSpacing: '0.1em', marginTop: 8}}>
          Esta pregunta tiene una respuesta.
        </div>
      </AbsoluteFill>

      {/* EyeWipe: transparent → #000000. Sin flash blanco ✓ */}
      <EyeWipe progress={eyeClose} direction="closing" />
    </AbsoluteFill>
  );
};

// ─── BLOQUE 4 · 180f · 6s ────────────────────────────────────────────────────
// "EL DIOS EN LA PLACA" visible 118f = 3.9s ✓
// Descripción visible 70f = 2.3s ✓
const Bloque4: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Eye abre desde negro — sin flash blanco ✓
  const eyeOpen = interpolate(f, [0, 25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const prefOp  = fi(f, 24, 18);
  const tSp     = spring({fps, frame: f - 45, config: {stiffness: 190, damping: 10}});
  const tY      = interpolate(tSp, [0, 1], [60, 0]);
  const descOp  = fi(f, 112, 22);
  // Slide exit a la izquierda — no expone blanco porque el fondo es negro ✓
  const exitX   = interpolate(f, [162, 180], [0, -1080], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{transform: `translateX(${exitX}px)`}}>
      <BlackBase />
      <Bg src="assets/edep/portada.png" kb0={1.0} kb1={1.02} ov="rgba(0,0,0,0.86)" />
      <AbsoluteFill style={{background: `${RED_GLOW}0.04)`, pointerEvents: 'none'}} />

      <AbsoluteFill style={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '0 76px', textAlign: 'center',
      }}>
        <div style={{opacity: prefOp, fontFamily: FM, fontSize: 42, color: C.dim, letterSpacing: '0.08em', marginBottom: 22}}>
          Esa respuesta es
        </div>
        <div style={{transform: `translateY(${tY}px)`, opacity: tSp}}>
          <div style={{fontFamily: FT, fontSize: S.title, color: C.text, lineHeight: 1}}>EL DIOS</div>
          <GlitchText text="EN LA PLACA" frame={f} startFrame={45} color={C.amber} fontSize={S.title} fontFamily={FT} />
        </div>
        <div style={{opacity: descOp, marginTop: 40}}>
          <div style={{fontFamily: FM, fontSize: S.sub, color: C.dim, lineHeight: 1.65}}>Una novela donde la ciencia</div>
          <div style={{fontFamily: FM, fontSize: S.sub, color: C.dim, lineHeight: 1.65}}>no es el escenario.</div>
          <div style={{fontFamily: FM, fontSize: S.sub, color: C.amber, letterSpacing: '0.08em', lineHeight: 1.65, marginTop: 10}}>Es el personaje.</div>
        </div>
      </AbsoluteFill>

      <EyeWipe progress={eyeOpen} direction="opening" />
    </AbsoluteFill>
  );
};

// ─── BLOQUE 5 · 450f · 15s ───────────────────────────────────────────────────
// TIMING VALIDADO — sin gaps de lectura cero
//
// 5A (f 0–165): "Amazon necesita señales" + "UNA RESEÑA VERIFICADA"
//   body visible f35 → hold 75f → "UNA RESEÑA" visible f140 → hold 25f → out f150–165
//   "UNA RESEÑA VERIFICADA" hold: 25f = 0.8s. Body: 115f = 3.8s ✓
//
// 5B (f 160–330): "0,00€" + confirmación
//   entry f160, body f170 visible f190 → "0,00€" spring f225 visible f242
//   below f268 visible f288 → hold 32f → out f320–330
//   "0,00€" visible 320-242 = 78f = 2.6s ✓  below hold: 32f = 1.1s ✓
//
// 5C (f 325–450): "2 min" + cierre emocional
//   spring f328 visible f345 → desc f352 visible f372
//   closing f385 visible f405 → out f425–450
//   "2 min" visible 425-345 = 80f = 2.7s ✓  closing hold: 425-405 = 20f = 0.7s ✓

const Bloque5A: React.FC<{f: number; fps: number}> = ({f, fps}) => {
  const bodyOp  = fi(f, 15, 20);
  const labelOp = fi(f, 88, 20);
  const tSp     = spring({fps, frame: f - 118, config: {stiffness: 190, damping: 12}});
  const tY      = interpolate(tSp, [0, 1], [30, 0]);
  const outOp   = fo(f, 150, 15);

  return (
    <AbsoluteFill style={{opacity: outOp, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 80px'}}>
      <div style={{opacity: bodyOp}}>
        <div style={{fontFamily: FM, fontSize: S.label, color: C.dim, letterSpacing: '0.14em', marginBottom: 44}}>
          SISTEMA: AMAZON ALGORITHM
        </div>
        <div style={{fontFamily: FM, fontSize: S.body, color: C.text, lineHeight: 1.65, marginBottom: 12}}>
          Amazon necesita señales
        </div>
        <div style={{fontFamily: FM, fontSize: S.body, color: C.text, lineHeight: 1.65, marginBottom: 56}}>
          para recomendar un libro.
        </div>
      </div>
      <div style={{opacity: labelOp, fontFamily: FM, fontSize: 44, color: C.dim, marginBottom: 20}}>
        La señal más potente:
      </div>
      <div style={{transform: `translateY(${tY}px)`, opacity: tSp}}>
        <ChromaticText
          text="UNA RESEÑA VERIFICADA"
          frame={f} startFrame={118} springVal={tSp}
          fontSize={52} color={C.amber}
          glowColor={`${AMBER_GLOW}0.8)`}
        />
      </div>
    </AbsoluteFill>
  );
};

const Bloque5B: React.FC<{f: number; fps: number}> = ({f, fps}) => {
  const lF    = f - 160;
  const inOp  = fi(lF, 0, 18);
  const bodyOp = fi(lF, 10, 20);
  // "0,00€" spring lF=65 → visible ~lF=82 = abs f=242
  const pSp   = spring({fps, frame: lF - 65, config: {stiffness: 240, damping: 7}});
  const pSc   = interpolate(pSp, [0, 1], [0, 1]);
  // "Y tu descarga…" lF=108 → visible ~lF=128 = abs f=288
  // outFade lF=160 → gap: 288 a 320 = 32f hold = 1.1s ✓
  const belowOp = fi(lF, 108, 20);
  const outOp  = fo(lF, 160, 18);

  return (
    <AbsoluteFill style={{opacity: inOp * outOp, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 80px'}}>
      <div style={{opacity: bodyOp}}>
        <div style={{fontFamily: FM, fontSize: S.body, color: C.text, lineHeight: 1.65, marginBottom: 12}}>
          Con Kindle Unlimited activo,
        </div>
        <div style={{fontFamily: FM, fontSize: S.body, color: C.text, lineHeight: 1.65, marginBottom: 24}}>
          puedes descargarlo a
        </div>
      </div>
      <div style={{transform: `scale(${pSc})`, transformOrigin: 'left center', marginBottom: 28}}>
        <GlitchText text="0,00€" frame={lF} startFrame={65} color={C.amber} fontSize={S.mega} fontFamily={FT} />
      </div>
      <div style={{opacity: belowOp}}>
        <div style={{fontFamily: FM, fontSize: S.sub, color: C.text, lineHeight: 1.65}}>Y tu descarga cuenta como</div>
        <div style={{fontFamily: FM, fontSize: S.sub, color: C.amber, lineHeight: 1.65}}>compra verificada.</div>
      </div>
    </AbsoluteFill>
  );
};

const Bloque5C: React.FC<{f: number; fps: number}> = ({f, fps}) => {
  const lF    = f - 325;
  const inOp  = fi(lF, 3, 18);
  // "2 min" lF=5 → visible ~lF=20
  const tSp   = spring({fps, frame: lF - 5, config: {stiffness: 170, damping: 13}});
  const tSc   = interpolate(tSp, [0, 1], [0, 1]);
  // desc lF=27 → visible ~lF=47
  const descOp = fi(lF, 27, 20);
  // closing lF=60 → visible ~lF=80 (abs f=405)
  // outFade lF=100 → gap: 80 a 100 = 20f = 0.7s ✓
  // "2 min" visible: 100-20 = 80f = 2.7s ✓
  const closOp = fi(lF, 60, 20);
  const outOp  = fo(lF, 100, 25);

  return (
    <AbsoluteFill style={{opacity: inOp * outOp, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 80px'}}>
      <div style={{transform: `scale(${tSc})`, transformOrigin: 'left center', marginBottom: 20}}>
        <div style={{fontFamily: FT, fontSize: S.mega, fontWeight: 700, color: C.red, lineHeight: 1}}>2 min</div>
      </div>
      <div style={{opacity: descOp, fontFamily: FM, fontSize: S.sub, color: C.dim, marginBottom: 52}}>
        es todo lo que tarda dejar una reseña
      </div>
      <div style={{opacity: closOp}}>
        <div style={{fontFamily: FM, fontSize: S.body, color: C.dim, lineHeight: 1.7}}>Sin reseñas, el libro existe.</div>
        <div style={{fontFamily: FM, fontSize: S.body, color: C.text, lineHeight: 1.7}}>Con la tuya, lo descubre</div>
        <div style={{fontFamily: FM, fontSize: S.body, color: C.text, lineHeight: 1.7}}>quien lo necesita.</div>
      </div>
    </AbsoluteFill>
  );
};

const Bloque5: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Slide desde la derecha — entra desde NEGRO (Bloque4 salió a la izquierda)
  const enterSp = spring({fps, frame: f, config: {stiffness: 190, damping: 26}});
  const slideIn = interpolate(enterSp, [0, 1], [1080, 0]);
  // Exit: zoom burst + corte a negro — sin flash blanco ✓
  const exitSc  = interpolate(f, [440, 450], [1.0, 1.04], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{transform: `translateX(${slideIn}px) scale(${exitSc})`, transformOrigin: 'center'}}>
      {/* Negro primero — evita flash en el cut de Series ✓ */}
      <BlackBase />

      {f < 168 && <Bloque5A f={f} fps={fps} />}
      {f >= 155 && f < 335 && <Bloque5B f={f} fps={fps} />}
      {f >= 320 && <Bloque5C f={f} fps={fps} />}

      {/* Cut final a negro — sin color ✓ */}
      {f >= 449 && <AbsoluteFill style={{background: C.bg}} />}
    </AbsoluteFill>
  );
};

// ─── BLOQUE 6 · 150f · 5s ────────────────────────────────────────────────────
// Simplificado: 3 elementos solo. Cada uno con hold suficiente.
// "GRATIS EN AMAZON"      visible f25 → hold 90f = 3s ✓
// "HASTA EL 24 DE ABRIL"  visible f65 → hold 50f = 1.7s ✓
// "El Dios en la Placa"   visible f110 → hold 20f = 0.7s (reinforcement del nombre) ✓
// Fade to black f128–148 — sin flash blanco ✓
const Bloque6: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const entrSc  = interpolate(f, [0, 20], [1.1, 1.0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const tSp     = spring({fps, frame: f - 12, config: {damping: 13, stiffness: 120}});
  const tY      = interpolate(tSp, [0, 1], [44, 0]);
  const dateSp  = spring({fps, frame: f - 48, config: {damping: 13, stiffness: 120}});
  const dateY   = interpolate(dateSp, [0, 1], [44, 0]);
  const nameSp  = spring({fps, frame: f - 92, config: {damping: 14, stiffness: 150}});
  const redGlow = `0 0 55px ${RED_GLOW}${0.65 + Math.sin(f / 18) * 0.3}), 0 0 110px ${RED_GLOW}${0.28 + Math.sin(f / 18) * 0.14})`;
  // Fade a negro en los últimos 22f — SIN ningún color, solo negro ✓
  const fadeBlk = interpolate(f, [128, 150], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <BlackBase />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${entrSc})`, transformOrigin: 'center'}}>
        <Bg src="assets/edep/portada.png" kb0={1.0} kb1={1.03} ov="rgba(0,0,0,0.85)" />
      </div>

      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 68px', textAlign: 'center', gap: 0}}>
        <div style={{transform: `translateY(${tY}px)`, opacity: tSp, marginBottom: 24}}>
          <GlitchText text="GRATIS EN AMAZON" frame={f} startFrame={12} color={C.text} fontSize={72} fontFamily={FT} />
        </div>
        <div style={{transform: `translateY(${dateY}px)`, opacity: dateSp, marginBottom: 48}}>
          <span style={{fontFamily: FT, fontSize: 52, color: C.red, textShadow: redGlow}}>
            HASTA EL 24 DE ABRIL
          </span>
        </div>
        {nameSp > 0.04 && (
          <ChromaticText
            text="El Dios en la Placa"
            frame={f} startFrame={92} springVal={nameSp}
            fontSize={58} color={C.amber}
            glowColor={`${AMBER_GLOW}0.85)`}
          />
        )}
      </AbsoluteFill>

      {/* Fade a negro puro — sin flash blanco ✓ */}
      <AbsoluteFill style={{background: C.bg, opacity: fadeBlk, pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};

// ─── BLOQUE 7 · 60f · 2s ─────────────────────────────────────────────────────
// Logo final — branding limpio sobre negro
const Bloque7: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  const tSp   = spring({fps, frame: f - 5, config: {damping: 18, stiffness: 95}});
  const tSc   = interpolate(tSp, [0, 1], [0.9, 1.0]);
  const glowP = 0.45 + Math.sin((f / 30) * Math.PI) * 0.28;
  const authOp = fi(f, 22, 15);
  const outOp  = fo(f, 38, 22);

  return (
    <AbsoluteFill style={{background: C.bg}}>
      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 76px', textAlign: 'center', gap: 22}}>
        <div style={{transform: `scale(${tSc})`, opacity: tSp * outOp}}>
          <div style={{
            fontFamily: FT, fontSize: 66, color: C.text, lineHeight: 1.1,
            textShadow: `0 0 55px ${AMBER_GLOW}${glowP}), 0 0 110px ${AMBER_GLOW}${glowP * 0.35})`,
          }}>
            EL DIOS EN LA PLACA
          </div>
        </div>
        <div style={{opacity: authOp * outOp, fontFamily: FM, fontSize: 30, color: C.dim, letterSpacing: '0.25em'}}>
          Israel Zamora Tejero
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── ROOT · 1800f ─────────────────────────────────────────────────────────────
// 90 + 360 + 240 + 270 + 180 + 450 + 150 + 60 = 1800 ✓
//
// FIX FLASH BLANCO CRÍTICO:
// El transform del glitch NO va en el AbsoluteFill raíz.
// Va en un div interior con overflow:hidden en el padre.
// Sin esto, los 3px de borde expuestos por el translate
// muestran el fondo blanco de Remotion Studio. ✓
export const Video_Dia21: React.FC = () => {
  const f = useCurrentFrame();
  const glitch = f % 97 < 4 && f > 90 && f < 1710;
  const gX = glitch ? Math.sin(f * 19) * 3 : 0;
  const gY = glitch ? Math.sin(f * 7) * 1  : 0;

  return (
    // Padre: negro + overflow hidden — clipa el translate del glitch ✓
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      {/* Hijo: recibe el transform — nunca expone bordes blancos ✓ */}
      <AbsoluteFill style={{transform: `translate(${gX}px, ${gY}px)`}}>
        <BioParticles width={1080} height={1920} />
        <ScanLines />

        <Series>
          <Series.Sequence durationInFrames={90}>  <Bloque0 /></Series.Sequence>
          <Series.Sequence durationInFrames={360}> <Bloque1 /></Series.Sequence>
          <Series.Sequence durationInFrames={240}> <Bloque2 /></Series.Sequence>
          <Series.Sequence durationInFrames={270}> <Bloque3 /></Series.Sequence>
          <Series.Sequence durationInFrames={180}> <Bloque4 /></Series.Sequence>
          <Series.Sequence durationInFrames={450}> <Bloque5 /></Series.Sequence>
          <Series.Sequence durationInFrames={150}> <Bloque6 /></Series.Sequence>
          <Series.Sequence durationInFrames={60}>  <Bloque7 /></Series.Sequence>
        </Series>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
