interface GlitchTextProps {
  text: string;
  frame: number;
  startFrame: number;
  color?: string;
  fontSize?: number;
  fontFamily?: string;
  ghostColorLeft?: string;
  ghostColorRight?: string;
}

export const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  frame,
  startFrame,
  color = "#cc7722",
  fontSize = 56,
  fontFamily = "Conthrax, monospace",
  ghostColorLeft = "#ff3a18",
  ghostColorRight = "#00ffff",
}) => {
  const localFrame = frame - startFrame;
  const glitchActive =
    localFrame > 0 &&
    ((localFrame % 23 < 2) || (localFrame % 47 < 3) || (localFrame % 71 < 2));

  const offsetX = glitchActive ? Math.sin(localFrame * 13.7) * 4 : 0;

  const baseStyle: React.CSSProperties = {
    fontFamily,
    fontSize,
    fontWeight: 700,
    color,
    textShadow: `0 0 40px ${color}99`,
    letterSpacing: "0.02em",
    position: "relative" as const,
    display: "inline-block",
  };

  if (!glitchActive) {
    return <span style={baseStyle}>{text}</span>;
  }

  return (
    <span style={{position: "relative", display: "inline-block"}}>
      <span
        style={{
          ...baseStyle,
          position: "absolute",
          color: ghostColorLeft,
          opacity: 0.75,
          transform: `translateX(${offsetX + 3}px)`,
          userSelect: "none",
        }}
      >
        {text}
      </span>
      <span
        style={{
          ...baseStyle,
          position: "absolute",
          color: ghostColorRight,
          opacity: 0.75,
          transform: `translateX(${-offsetX - 3}px)`,
          userSelect: "none",
        }}
      >
        {text}
      </span>
      <span style={baseStyle}>{text}</span>
    </span>
  );
};
