import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from "remotion";

export const IntroAtmosferica: React.FC = () => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 60], [1.05, 1.12]);
  const opacity = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: "clamp"});
  const fadeOut = interpolate(frame, [40, 60], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: opacity * fadeOut}}>
        <Img
          src={staticFile("assets/edep/portada.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale})`,
            filter: "saturate(0.6) brightness(0.7)",
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.85) 100%)",
          opacity: fadeOut,
        }}
      />
      <AbsoluteFill
        style={{
          background: "rgba(204,119,34,0.03)",
          opacity: fadeOut,
        }}
      />
    </AbsoluteFill>
  );
};
