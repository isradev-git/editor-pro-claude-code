import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

const DATA_CHARS = '01ATGCNEURON';
const COLUMNS = 12;

interface DataRainProps {
  opacity?: number;
}

export const DataRain: React.FC<DataRainProps> = ({opacity = 0.04}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
      {Array.from({length: COLUMNS}, (_, col) => {
        const x = (1080 / COLUMNS) * col + 20;
        const speed = 0.8 + (col % 3) * 0.4;
        const chars = Array.from({length: 20}, (_, row) => {
          const charIndex = Math.floor(
            (col * 7 + row * 3 + frame * speed * 0.1) % DATA_CHARS.length
          );
          const y = ((row * 96 + frame * speed * 1.5) % 1920) - 20;
          const charOpacity = 0.3 + Math.sin((row + frame * 0.05) * 1.3) * 0.2;
          return (
            <div
              key={row}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                fontFamily: "'Space Mono', monospace",
                fontSize: 12,
                color: `rgba(204,119,34,${charOpacity})`,
                userSelect: 'none',
              }}
            >
              {DATA_CHARS[charIndex]}
            </div>
          );
        });
        return <React.Fragment key={col}>{chars}</React.Fragment>;
      })}
    </AbsoluteFill>
  );
};
