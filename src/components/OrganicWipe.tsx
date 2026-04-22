import {AbsoluteFill, interpolate} from "remotion";

interface OrganicWipeProps {
  progress: number;
}

export const OrganicWipe: React.FC<OrganicWipeProps> = ({progress}) => {
  if (progress >= 1) return null;
  const opacity = interpolate(progress, [0, 0.3, 1], [1, 0.5, 0]);

  return (
    <AbsoluteFill
      style={{
        background: "#000000",
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};
