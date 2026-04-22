import {interpolate} from "remotion";

interface ChromaticTextProps {
  text: string;
  frame: number;
  startFrame: number;
  springVal: number;
  fontSize?: number;
  color?: string;
  glowColor?: string;
}

export const ChromaticText: React.FC<ChromaticTextProps> = ({
  text,
  frame,
  startFrame,
  springVal,
  fontSize = 58,
  color = "#ff3a18",
  glowColor = "rgba(255,58,24,0.8)",
}) => {
  const localFrame = frame - startFrame;
  const chromaOffset =
    localFrame < 15
      ? interpolate(localFrame, [0, 15], [8, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const translateY = interpolate(springVal, [0, 1], [40, 0]);

  const baseStyle: React.CSSProperties = {
    fontFamily: "Conthrax, monospace",
    fontSize,
    fontWeight: 700,
    letterSpacing: "0.05em",
    lineHeight: 1,
    userSelect: "none" as const,
  };

  return (
    <div
      style={{
        opacity: springVal,
        transform: `translateY(${translateY}px)`,
        position: "relative",
        display: "inline-block",
      }}
    >
      <span
        style={{
          ...baseStyle,
          position: "absolute",
          color: "#ff0000",
          opacity: chromaOffset > 0 ? 0.6 : 0,
          transform: `translateX(${-chromaOffset}px)`,
          left: 0,
          top: 0,
        }}
      >
        {text}
      </span>
      <span
        style={{
          ...baseStyle,
          position: "absolute",
          color: "#00ffff",
          opacity: chromaOffset > 0 ? 0.6 : 0,
          transform: `translateX(${chromaOffset}px)`,
          left: 0,
          top: 0,
        }}
      >
        {text}
      </span>
      <span
        style={{
          ...baseStyle,
          color,
          textShadow: `0 0 40px ${glowColor}, 0 0 80px ${glowColor.replace("0.8", "0.4")}`,
          position: "relative",
        }}
      >
        {text}
      </span>
    </div>
  );
};
