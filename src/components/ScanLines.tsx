import {AbsoluteFill, useCurrentFrame} from "remotion";

export const ScanLines: React.FC = () => {
  const frame = useCurrentFrame();
  const offsetY = (frame * 2) % 4;

  return (
    <AbsoluteFill style={{pointerEvents: "none", zIndex: 999}}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 3px,
            rgba(0,0,0,0.06) 3px,
            rgba(0,0,0,0.06) 4px
          )`,
          backgroundPositionY: `${offsetY}px`,
        }}
      />
    </AbsoluteFill>
  );
};
