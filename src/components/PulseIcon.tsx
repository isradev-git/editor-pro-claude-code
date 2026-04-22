import {useCurrentFrame} from "remotion";

export const PulseIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin((frame / 30) * Math.PI * 2) * 0.08;
  const glowOpacity = 0.4 + Math.sin((frame / 30) * Math.PI * 2) * 0.3;

  return (
    <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 8}}>
      <div
        style={{
          transform: `scale(${pulse})`,
          filter: `drop-shadow(0 0 ${20 * glowOpacity}px rgba(204,119,34,${glowOpacity}))`,
        }}
      >
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <rect x="12" y="8" width="56" height="64" rx="4" stroke="#cc7722" strokeWidth="2" fill="none" />
          <rect x="20" y="20" width="40" height="4" rx="2" fill="#cc7722" opacity="0.6" />
          <rect x="20" y="30" width="40" height="4" rx="2" fill="#cc7722" opacity="0.4" />
          <rect x="20" y="40" width="30" height="4" rx="2" fill="#cc7722" opacity="0.4" />
          <circle cx="40" cy="60" r="3" fill="#cc7722" opacity="0.8" />
        </svg>
      </div>
      <div
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 13,
          color: "#cc7722",
          letterSpacing: "0.25em",
          opacity: 0.8,
          textTransform: "uppercase",
        }}
      >
        Kindle Unlimited
      </div>
    </div>
  );
};
