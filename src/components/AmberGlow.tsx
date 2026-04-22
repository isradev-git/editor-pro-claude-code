import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

interface AmberGlowProps {
  intensity?: number;
  positionY?: string;
}

export const AmberGlow: React.FC<AmberGlowProps> = ({
  intensity = 1,
  positionY = '50%',
}) => {
  const frame = useCurrentFrame();
  const pulse = 0.6 + Math.sin((frame / 40) * Math.PI) * 0.4;

  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 2}}>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: positionY,
          transform: 'translate(-50%, -50%)',
          width: 600,
          height: 300,
          background: `radial-gradient(ellipse at center,
            rgba(204,119,34,${0.12 * pulse * intensity}) 0%,
            rgba(204,119,34,${0.06 * pulse * intensity}) 40%,
            transparent 70%
          )`,
          borderRadius: '50%',
          filter: 'blur(40px)',
        }}
      />
    </AbsoluteFill>
  );
};
