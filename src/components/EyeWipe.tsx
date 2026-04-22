import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';

interface EyeWipeProps {
  progress: number;
  direction: 'closing' | 'opening';
}

export const EyeWipe: React.FC<EyeWipeProps> = ({progress, direction}) => {
  const radius =
    direction === 'closing'
      ? interpolate(progress, [0, 1], [150, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
      : interpolate(progress, [0, 1], [0, 150], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(
          circle at center,
          transparent ${radius}%,
          #000000 ${radius + 5}%
        )`,
        pointerEvents: 'none',
        zIndex: 100,
      }}
    />
  );
};
